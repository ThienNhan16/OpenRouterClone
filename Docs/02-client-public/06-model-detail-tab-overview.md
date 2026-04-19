# Model Detail — Overview

## Goal
Giới thiệu model ở mức quyết định nhanh: model này là gì, dành cho việc gì, hỗ trợ gì, cost/context ra sao.

## Required content blocks
1. **Hero summary**
   - title
   - canonical slug
   - release date
   - knowledge cutoff
   - context window
   - primary price snapshot
2. **Description block**
   - 1–3 paragraphs
3. **Quick facts rail**
   - modalities
   - reasoning/tool calling support
   - structured outputs support
   - max output [nếu có]
4. **Category/health chips**
   - examples from snippet: Academia / Finance / Health / Legal / Marketing …
5. **Warnings & notices**
   - deprecated note
   - replacement recommendation
6. **External references**
   - model weights
   - blog post
   - GitHub repo
   - license
7. **Recent activity teaser**
   - sparkline or small chart preview leading to Activity section

## Quick actions
- Chat with this model
- Compare
- View Pricing
- View Uptime
- View API usage example

## Rules for copy density
- paragraph width moderate, not full-bleed
- technical metadata should be pill/table, not long prose
- warnings must sit above description, not buried below

## Empty/missing-data behavior
- if knowledge cutoff unknown -> hide field, do not print `N/A`
- if external links absent -> suppress row entirely
- if categories unavailable -> omit chips block
