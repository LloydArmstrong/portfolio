---
date: '2026-11-01'
title: 'Moved Flink secrets from encrypted files to External Secrets + Vault'
impact: 'Encrypted Flink secret files for all 4 environments removed from Git; secrets now come from Vault'
theme: 'Platform & Architecture'
company: 'METRO Markets'
skills: ['Flink', 'Kubernetes', 'External Secrets Operator', 'Vault', 'Kustomize']
highlight: true
draft: false
---

Flink jobs on Kubernetes were reading credentials from SOPS-encrypted files committed alongside their manifests. Replaced this with External Secrets Operator backed by Vault (JWT auth), with read/write secret mappings aligned across dev, staging and prod, and wrote the deployment guide for it. The old encrypted files have since been removed from the repo.
