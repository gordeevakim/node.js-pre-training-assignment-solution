/* eslint-disable @typescript-eslint/no-unused-vars */
// Task 02: Mini functional–utility library
// All helpers are declared but not implemented.

function validateInput <T>(source:readonly T[]): void{

if(source===null || source===undefined)
  throw new TypeError("Input is not valid")

}

export function mapArray<T, R>(source: readonly T[], mapper: (item: T, index: number) => R): R[] {
  validateInput(source);
  const result: R[] = [];
  for(var i=0; i<source.length; i++){

result[i]=mapper(source[i], i);

  }
  return result;
  
}

export function filterArray<T>(source: readonly T[], predicate: (item: T, index: number) => boolean): T[] {
  validateInput(source);
  const result: T[] = [];
  for(var i=0; i<source.length; i++) {

   if(predicate(source[i], i)){

    result.push(source[i])

   }

  }
  return result;
}

export function reduceArray<T, R>(source: readonly T[], reducer: (acc: R, item: T, index: number) => R, initial: R): R {
    validateInput(source);
     var result: R;
     let acc: R = initial;
     for(var i=0; i<source.length; i++) {
      
     acc= reducer(acc, source[i], i);

     }
     result = acc;
     return result;
}

export function partition<T>(source: readonly T[], predicate: (item: T) => boolean): [T[], T[]] {
    validateInput(source);
    const pass:T[] = [];
    const fail:T[] = [];

    for(var i = 0; i<source.length; i++) {

      if(predicate(source[i])) {pass.push(source[i])} else {fail.push(source[i])}

    }
    return [pass, fail];
}

export function groupBy<T, K extends PropertyKey>(source: readonly T[], keySelector: (item: T) => K): Record<K, T[]> {
    validateInput(source);
    const result = {} as Record<K, T[]>;
    for(const item of source) {

const key = keySelector(item);
if (!Object.prototype.hasOwnProperty.call(result, key)) {
  result[key] = [];
}
result[key].push(item);

    }
    return result;
}
