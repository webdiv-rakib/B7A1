## 1. Why is any a “Type Safety Hole” and Why is unknown Safer?
In TypeScript, type safety helps developers catch errors before running the program. However, the any type disables this protection completely, which is why it is often called a type safety hole. When a variable is assigned the type any, TypeScript stops checking it. This means we can perform any operation on that value without warnings even if the operation is invalid.
```typescript
let userData: any = "John Doe";
userData.push("Smith");
```

## Why unknown is Safer
The unknown type is a safer alternative for handling unpredictable data such as:
- API responses.
- User input.
- External libraries.
- JSON data.
```typescript
let rawData: unknown = "Hello TypeScript";

```
## What is Type Narrowing?
Type narrowing is the process of reducing a broad type into a more specific type using checks like:
- typeof.
- instanceof.
- conditionals.
- custom type guards.

```typescript
let rawData: unknown = "Hello TypeScript";

if (typeof rawData === "string") {
    console.log(rawData.toUpperCase());
}
```
