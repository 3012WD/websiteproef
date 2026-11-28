[CmdletBinding()]
param(
    [Parameter(Mandatory)]
    [ValidateSet('redactie-1', 'redactie-2')]
    [string] $Redacteur,
    [switch] $ControleerKluis
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing
if (-not ('Dorpsproef.Tijdelijk' -as [type])) {
    Add-Type -TypeDefinition @"
using System;
using System.ComponentModel;
using System.Runtime.InteropServices;
using System.Text;
using System.Text.RegularExpressions;

namespace Dorpsproef {
    public static class Tijdelijk {
        [StructLayout(LayoutKind.Sequential)]
        private struct Credential {
            public uint Flags, Type;
            public IntPtr TargetName, Comment;
            public System.Runtime.InteropServices.ComTypes.FILETIME LastWritten;
            public uint CredentialBlobSize;
            public IntPtr CredentialBlob;
            public uint Persist, AttributeCount;
            public IntPtr Attributes, TargetAlias, UserName;
        }

        [DllImport("advapi32.dll", EntryPoint = "CredReadW", CharSet = CharSet.Unicode, SetLastError = true)]
        private static extern bool CredRead(string target, uint type, uint flags, out IntPtr result);
        [DllImport("advapi32.dll")]
        private static extern void CredFree(IntPtr value);

        public static string Lees(string redacteur) {
            if (redacteur != "redactie-1" && redacteur != "redactie-2")
                throw new ArgumentException("Kies een van de twee proefredacteurs.");
            IntPtr ruimte;
            if (!CredRead(redacteur + ".3012WD Sveltia proef", 1, 0, out ruimte))
                throw new Win32Exception(Marshal.GetLastWin32Error(), "Geen proefwachtwoord in de eigen Windows-kluis.");
            byte[] bytes = null;
            try {
                var cred = (Credential)Marshal.PtrToStructure(ruimte, typeof(Credential));
                if (cred.CredentialBlobSize < 16 || cred.CredentialBlobSize > 256)
                    throw new InvalidOperationException("Onverwacht type kluisvermelding.");
                bytes = new byte[cred.CredentialBlobSize];
                Marshal.Copy(cred.CredentialBlob, bytes, 0, bytes.Length);
                var tekst = bytes.Length > 1 && bytes[1] == 0 ? Encoding.Unicode.GetString(bytes) : Encoding.UTF8.GetString(bytes);
                tekst = tekst.TrimEnd('\0');
                if (!Regex.IsMatch(tekst, "^[A-Za-z0-9_-]{24,100}$"))
                    throw new InvalidOperationException("Onverwacht type kluisvermelding.");
                return tekst;
            }
            finally {
                if (bytes != null) Array.Clear(bytes, 0, bytes.Length);
                CredFree(ruimte);
            }
        }
    }
}
"@
}

if ($ControleerKluis) {
    $null = [Dorpsproef.Tijdelijk]::Lees($Redacteur)
    Write-Output 'De persoonlijke kluisvermelding is leesbaar.'
    return
}
$venster = New-Object Windows.Forms.Form
$venster.Text = 'Tijdelijk wachtwoord · 3012WD'
$venster.StartPosition = 'CenterScreen'
$venster.ClientSize = New-Object Drawing.Size(575, 210)
$venster.FormBorderStyle = 'FixedDialog'
$venster.MaximizeBox = $false
$venster.MinimizeBox = $false
$venster.Font = New-Object Drawing.Font('Segoe UI', 10)
$uitleg = New-Object Windows.Forms.Label
$uitleg.Location = New-Object Drawing.Point(16, 15)
$uitleg.Size = New-Object Drawing.Size(545, 70)
$uitleg.Text = "Persoonlijk proefaccount: $Redacteur. Toon het tijdelijke wachtwoord aan de aangewezen ontvanger. Bij de eerste aanmelding kiest die een eigen wachtwoord."
$code = New-Object Windows.Forms.Label
$code.Location = New-Object Drawing.Point(16, 90)
$code.Size = New-Object Drawing.Size(540, 42)
$code.Font = New-Object Drawing.Font('Consolas', 14)
$toon = New-Object Windows.Forms.Button
$toon.Text = 'Tijdelijk tonen'
$toon.Location = New-Object Drawing.Point(16, 147)
$toon.Size = New-Object Drawing.Size(175, 38)
$sluit = New-Object Windows.Forms.Button
$sluit.Text = 'Sluiten'
$sluit.Location = New-Object Drawing.Point(379, 147)
$sluit.Size = New-Object Drawing.Size(175, 38)
$sluit.DialogResult = [Windows.Forms.DialogResult]::Cancel
$venster.CancelButton = $sluit
$timer = New-Object Windows.Forms.Timer
$timer.Interval = 20000
$verberg = { $timer.Stop(); $code.Text = ''; $toon.Enabled = $true }
$timer.Add_Tick($verberg)
$venster.Add_Deactivate($verberg)
$toon.Add_Click({
    try {
        $code.Text = [Dorpsproef.Tijdelijk]::Lees($Redacteur)
        $toon.Enabled = $false
        $timer.Start()
    } catch {
        $code.Text = 'De persoonlijke kluisvermelding is niet beschikbaar.'
    }
})
$venster.Controls.AddRange(@($uitleg, $code, $toon, $sluit))
try { $null = $venster.ShowDialog() }
finally { $code.Text = ''; $timer.Dispose(); $venster.Dispose() }
