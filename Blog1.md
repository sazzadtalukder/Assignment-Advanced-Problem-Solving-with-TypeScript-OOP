
##Type Safety with "any" vs 'unknown'

We used typescript so that it can insure type safety. But sometimes we have to work with data which types we don't know. In that case we use "any" or "unkown". But Using 'any' may cause unsafety for code.


'Any' type stops the checking of type. This is called 'Type Safety Hole' that can lead to run-time crashes. Although unknown can take any type value but it is restricted as it needs to prove before doing something. That's why unknown is the safer choice for handling unpredictable data


```typescript
let simpleString: any = "Md. Sazzad";
simpleString.calledMethod();
```
Although this wil not give error at compile time, but give error at run time as there is no method like this(calledMethod)  as it is a string

```
let simpleString: unknown = "Hello"; .
if (typeof simpleString === "string") {
console.log(simpleString.toUpperCase()); // which is safe
}
```

The concept of type narrowing : →


When variable types are big like ( string | number | unknown ) then using conditional logic make the type specific is called type narrowing. It makes the type more specific and narrow.


Suppose we have a type string | number . If we call .toUpperCase() then typescript will give error. Using  typeof ( Type Guards ) we can do this.

```
let stringOrNum = (id: string | number)=> {
  if(typeof id === 'string'){
    console.log(id.toUpperCase();
  } else if( typeof id ===number){
    console.log(id.toFixed(2));
  }
}
```



