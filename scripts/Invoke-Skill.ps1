<#
.SYNOPSIS
PowerShell runner for standalone skill repository gro-meta-ads-account-consolidation.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/gro-meta-ads-account-consolidation'
)

$ErrorActionPreference = 'Stop'
$SkillId = '327'
$SkillSlug = 'gro-meta-ads-account-consolidation'
$RepoUrl = 'https://github.com/vbc-official/gro-meta-ads-account-consolidation.git'

$RequiredInputs = @(
    @{ Field = 'Current Account Export'; Detail = 'Last 30 days of campaign, ad set, and ad-level spend, conversions, CPA, and learning status.' },
    @{ Field = 'Monthly Ad Budget & Target CPA'; Detail = 'Total Meta budget and allowable CPA or minimum ROAS threshold.' },
    @{ Field = 'Conversion Event & Attribution Window'; Detail = 'Primary optimization event (Purchase, Qualified Lead) and click/view window (e.g., 7d click / 1d view).' },
    @{ Field = 'Product Catalog & Margin Tiers'; Detail = 'SKU groups or service lines that require distinct landing pages or ROAS targets.' }
)
$Checklist = @(
    'Fragmentation audit showing learning-limited spend percentage and overlap findings.',
    'Target account blueprint specifying campaign types, budgets, and naming conventions.',
    'Audience exclusion list and CAPI/pixel verification sign-off.',
    '7-day phased cutover schedule with rollback criteria.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Simplified Meta Ads Account Structure for Maximum Algorithm Signal'
            Category = 'Growth, Paid Ads & CRO'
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
