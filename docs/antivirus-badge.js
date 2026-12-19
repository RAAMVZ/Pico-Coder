(() => {
  'use strict';

  const providers = Object.freeze({
    microsoft_defender: 'Microsoft Defender'
  });
  const sha256 = /^[0-9a-f]{64}$/;
  const releaseBase = 'https://github.com/RAAMVZ/Pico-Coder/releases/tag/';

  function validEvidence(scan, provider, filename, hash) {
    if (!scan || scan.filename !== filename || scan.sha256 !== hash || scan.status !== 'passed' ||
        !Number.isFinite(Date.parse(scan.scan_utc)) || Date.parse(scan.scan_utc) > Date.now() + 300000) return false;
    return scan.exit_code === 0 && /^[0-9.]+$/.test(scan.engine_version || '') &&
      /^[0-9.]+$/.test(scan.signature_version || '') && !scan.url;
  }

  async function loadReport() {
    const current = window.ESP32_SITE_CONFIG?.publishedVersion;
    if (!/^v\d+\.\d+\.\d+$/.test(current || '')) return null;
    const fetchJson = async name => {
      const response = await fetch('./security/' + name + '.json?cacheBust=' + Date.now(), {cache: 'no-store'});
      return response.ok ? response.json() : null;
    };
    const report = await fetchJson('latest');
    if (!report || report.schema_version !== 4 || report.status !== 'passed' ||
        report.application !== 'Pico Coder' || report.release_tag !== current ||
        report.version !== current.slice(1) || report.filename !== 'picocoder.exe' ||
        report.zip_filename !== 'Pico-Coder-' + report.version + '.zip' ||
        !sha256.test(report.sha256 || '') || !sha256.test(report.zip_sha256 || '') ||
        report.github_release !== releaseBase + current || report.updater_ed25519_verified !== true ||
        typeof report.windows_authenticode?.verified !== 'boolean') return null;

    for (const provider of (Object.keys(providers))) {
      if (!validEvidence(report.scans?.[provider]?.exe, provider, report.filename, report.sha256) ||
          !validEvidence(report.scans?.[provider]?.zip, provider, report.zip_filename, report.zip_sha256)) return null;
    }
    const codex = await fetchJson('ai-latest');
    if (codex?.schema_version === 2 && codex.provider === 'OpenAI Codex CLI' && codex.status === 'completed' &&
        (codex.release_tag !== current || codex.exe_sha256 !== report.sha256 || codex.zip_sha256 !== report.zip_sha256)) return null;
    return report;
  }

  window.ESP32_ANTIVIRUS_PROVIDERS = providers;
  let reportPromise;
  window.loadAntivirusReport = () => reportPromise ??= loadReport().catch(() => null);

  const badge = document.querySelector('[data-antivirus-badge]');
  if (!badge) return;
  window.loadAntivirusReport().then(report => {
    if (!report) return;
    badge.classList.add('is-verified');
    const label = badge.querySelector('.trust-badge-text');
    if (label) label.textContent = badge.getAttribute('data-antivirus-badge') === 'ru'
      ? 'Антивирусный отчёт доступен'
      : 'Antivirus report available';
  });
})();

