# JavaScript Day 1: Payment Examples

My first week of JavaScript fundamentals, built as part of my journey from manual QA to test automation. Each exercise uses a payment scenario, since that's the domain I know best.

## What I practiced

- Variables: `const` for values that don't change, `let` for values that do
- Data types: strings, numbers, booleans, `null` and `undefined`
- Template strings and joining text with `+`
- Number formatting with `toFixed(2)` to avoid decimal errors
- Comparison operators: `>`, `<`, `>=`, `<=`, `===`, `!==`
- Logical operators: `&&` and `||`
- Conditions with `if`, `else if` and `else`

## Exercises

All exercises are in `day1.js`:

- **Transaction status**: prints a message for success, pending or failed
- **Fee calculation**: amounts of 500 or more pay a fee of 20, others pay 10
- **Amount validation**: an amount is valid only if it's greater than zero
- **Payment checker**: validates the amount, sets the fee, calculates the total and prints a summary
- **Logical rules**: approval and manual-review rules using `&&` and `||`

## How to run

Install Node.js, then run this in the project folder:

`node day1.js`

## Next steps

TypeScript, Git workflow, then Playwright for web test automation.
