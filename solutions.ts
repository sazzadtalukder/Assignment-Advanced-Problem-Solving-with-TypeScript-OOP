// Problem 1 -->
const filterEvenNumbers =(arr : number[]): number[]=>{
    let evenArray =arr.filter((num:number) =>num%2==0)
    return evenArray;
}


//Problem 2 -->
const reverseString =(text : string): string=>{
    let newArray= text.split('');
    let len= newArray.length;
    
    for(let i=0,j=len-1;i<j;i++,j--){
        let temp  = newArray[i]! ;
        newArray[i] = newArray[j]!;
        newArray[j] = temp;
         
    }
    return newArray.join('');
    
    
}

//Problem -3
type Number = number;
type String = string;
type StringOrNumber = Number | String;

const checkType = (value: StringOrNumber)=>{
    if(typeof value === 'string'){
        return 'String'
    }else if(typeof value === 'number'){
        return "Number"
    }
}
//Problem-4

const getProperty=<T,K extends keyof T>(obj: T, key: K)=>{
    return obj[key]
}

//Problem -5
interface Book {
    title : string, 
    author: string, 
    publishedYear: number
}
const toggleReadStatus =(book: Book)=>{
    return {
        ...book,
        isRead: true

    }
}

// Problem 6
class Person {
    name: string;
    age: number;
    constructor(name: string, age: number){
        this.name = name;
        this.age = age;
    }

}
class Student extends Person{
    grade: string;
    constructor(name: string,age: number,grade: string){
        super(name,age)
        this.grade  =grade
    }
    getDetails = ()=>{
        return `Name: ${this.name}, Age: ${this.age}, Grade: ${this.grade}`
    }
}
//Problem 7
const getIntersection =(num1: number[], num2: number[])=>{
    let commonArray: number[] = []
    for(let i=0;i<num1.length;i++){
        if(num2.includes(num1[i]!))
            commonArray.push(num1[i]!)
            
    }
    return commonArray
}

