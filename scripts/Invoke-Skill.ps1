<#
.SYNOPSIS
PowerShell runner for standalone skill repository doc-api-reference-quickstart-docs.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/doc-api-reference-quickstart-docs'
)

$ErrorActionPreference = 'Stop'
$SkillId = '402'
$SkillSlug = 'doc-api-reference-quickstart-docs'
$RepoUrl = 'https://github.com/vbc-official/doc-api-reference-quickstart-docs.git'

$RequiredInputs = @(
    @{ Field = 'API Specification'; Detail = 'OpenAPI 3.x spec, GraphQL SDL, protobuf definitions, or route handler source files.' },
    @{ Field = 'Authentication Model'; Detail = 'Token format (Bearer JWT, API key header, OAuth2 flow), scopes, and sandbox base URL.' },
    @{ Field = 'Core Use Cases'; Detail = 'Top 3-5 integration workflows developers perform first (e.g., create resource, poll status, handle webhook).' },
    @{ Field = 'Rate Limits & Pagination'; Detail = 'Quota headers, backoff expectations, and cursor or offset pagination contract.' }
)
$Checklist = @(
    '5-Minute Quickstart guide with working `curl` and language-specific examples.',
    'Standardized endpoint reference pages with parameter tables, schemas, and full request/response pairs.',
    'Dedicated guides for Authentication, Pagination, Rate Limits, and Error Codes.',
    'Schema and example parity check passed against source spec.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Structuring API Reference Docs, Examples, and 5-Minute Quickstarts'
            Category = 'Technical & Business Writing'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
