---
date: '2026-11-01'
title: 'Moved Flink secrets from encrypted files to External Secrets + Vault'
impact: 'TODO: quantify (e.g. N jobs / 3 environments with no secrets in Git)'
theme: 'Platform & Architecture'
company: 'METRO Markets'
skills: ['Flink', 'Kubernetes', 'External Secrets Operator', 'Vault', 'Kustomize']
highlight: true
draft: true
---

Flink jobs on Kubernetes were reading credentials from SOPS-encrypted files committed alongside their manifests. Replaced this with External Secrets Operator backed by Vault (JWT auth), with read/write secret mappings aligned across dev, staging and prod, and wrote the deployment guide for it. TODO: confirm how many jobs moved and whether the old encrypted files are now retired.
