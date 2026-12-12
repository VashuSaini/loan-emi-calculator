# Loan EMI Calculator

A React + Vite app that works out the monthly EMI, total interest and total repayment for a loan, with a principal-vs-interest donut chart.

**Live demo:** https://vashusaini.github.io/loan-emi-calculator/

## Features
- Loan amount (min ₹10,000), interest rate (1–30%) and tenure (1–30 years), each checked as you submit
- Indian number formatting (₹ 5,00,000)
- Donut chart showing what share of the total repayment is interest
- Layout that adjusts for smaller screens

## Formula
```
EMI = P × r × (1 + r)^n / ((1 + r)^n − 1)
```
`P` = principal, `r` = monthly interest rate (annual % ÷ 12 ÷ 100), `n` = tenure in months.

## Run locally
```bash
npm install
npm run dev
```

## Deploy to GitHub Pages
```bash
npm run deploy
```
