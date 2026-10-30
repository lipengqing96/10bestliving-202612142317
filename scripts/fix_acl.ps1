 = New-Object System.Security.Principal.SecurityIdentifier('S-1-5-21-2588118036-3428341561-955572352-3129474851')
 = 'C:\Users\25061\Documents\ChatGPT\csctechltd.com\.git'
 = Get-ChildItem  -Recurse -Force
 = 0
foreach ( in ) {
    try {
         = Get-Acl .FullName
         = .Access | Where-Object { .IdentityReference -eq  -and .AccessControlType -eq 'Deny' }
        foreach ( in ) {
            .RemoveAccessRule() | Out-Null
            ++
        }
        if (.Count -gt 0) {
            Set-Acl .FullName 
        }
    } catch {}
}
Write-Output "Removed  deny rules"
