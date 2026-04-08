# CHANGES.md

## Variable Renames

| Old Name | New Name | Why |
|---|---|---|
| d | confessionData | describes what data it holds |
| arr | filteredData | represents processed array |
| res2 | processedResponse | indicates transformation |

## Function Splits

### handleAll() split into:
- validateInput() — checks required fields
- processData() — handles transformation
- saveToDatabase() — DB operation
- formatResponse() — prepares response

Why: original function handled multiple responsibilities making it hard to maintain.