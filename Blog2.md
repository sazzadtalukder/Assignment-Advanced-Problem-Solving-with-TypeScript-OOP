##DRY Code with Utility Types: Pick and Omit 


Pick-->
In big object when we want some properties then we use pick. It works as Whitelist.

```
interface Person {
  id: number;
  name: string;
  email: string;
  phone: string;
  address : {
    city: string;
  }
}
```
Now Creating UserInfo with only name and email
```
type UserInfo = Pick <Person, "name" | "email>
```
Omit-->


When we want all property except some then it use. It works like Blacklist
```
type PublicPerson = Omit< Person, "address" | "phone">
```
This is how it keep our code dry . We don’t need to duplicate code. Using Instance of Master class we can Pick or Omit .
