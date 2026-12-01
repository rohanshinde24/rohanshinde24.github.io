# Resume publishing

The public repository does not track the current resume PDF. GitHub Actions adds
it to `frontend/build/resume.pdf` after building the site. The resume viewer and
download buttons use `/resume.pdf`; direct downloads use `Rohan_Shinde_Resume.pdf`.

## Update the standard resume

Sign in to GitHub CLI as an account with permission to manage this repository's
Actions secrets, then run from the repository root:

```sh
python3 .github/scripts/configure-resume.py /absolute/path/to/resume.pdf
```

The helper splits the encoded PDF into secrets below GitHub's individual size
limit, uploads through stdin, and saves part count, byte count, and SHA-256 in a
separate secret. It supports PDFs up to 240,000 bytes. It never commits the PDF or
prints its encoded contents. For a local preview, copy the PDF to the ignored
`frontend/public/resume.pdf` path.

Push the portfolio changes or manually run **Deploy GitHub Pages** after updating
the secrets. Deployment stops if the protected PDF is missing, incomplete, or
fails its size or checksum validation.

## Access limitations

The published PDF is public on the portfolio and is also included in GitHub's
downloadable Pages deployment artifact. This setup excludes the latest PDF from
public source files, not from the published website or its deployment package.
Older resumes already committed remain in Git history. No history rewrite is
performed by this setup.
