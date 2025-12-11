type KeyValuePair<K, V> = [K, V];

class HashTable<K extends string | number, V> {
  public size: number
  public buckets: KeyValuePair<K, V>[][]

  constructor(size = 50) {
    this.buckets = new Array(size);           // Array of buckets (each bucket is a list of key-value pairs)
    this.size = size;                         // Number of buckets
  }

  _hash(key: K) {
    let hash = 0;
    const keyString = String(key);            // Convert key to string so we can iterate over characters
    for (let i = 0; i < keyString.length; i++) {
      // Simple hashing: multiply char code by its index and take modulo by table size
      hash = (hash + keyString.charCodeAt(i) * i) % this.size;
    }

    return hash;                              // Output index for the buckets array
  }

  set(key: K, value: V) {
    const index = this._hash(key);            // Compute bucket index

    if (!this.buckets[index]) {
      this.buckets[index] = [];               // Initialize bucket if it doesn't exist
    }

    const bucket = this.buckets[index];

    for (let i = 0; i < bucket.length; i++) { // Check if key already exists → update value
      if (bucket[i]![0] === key) {            // Found existing key
        bucket[i]![1] = value;                // Update value in-place
        return;
      }
    }

    bucket.push([key, value]);                // If key doesn't exist → push new key-value pair
  }

  get(key: K) {
    const index = this._hash(key);
    const bucket = this.buckets[index];

    if (bucket) {
      for (let i = 0; i < bucket.length; i++) {
        if (bucket[i]![0] === key) {
          return bucket[i]![1];               // Return stored value
        }
      }
    }

    return undefined;                          // Key not found
  }

  remove(key: K) {
    const index = this._hash(key);
    const bucket = this.buckets[index];

    if (bucket) {
      for (let i = 0; i < bucket.length; i++) {
        if (bucket[i]![0] === key) {
          bucket.splice(i, 1);                // Remove key-value pair from bucket
          return true;
        }
      }
    }

    return false;                             // Key not found
  }
}

const f = new HashTable(10);

f.set('name', 'Vova');
f.set('age', 30);
f.set('city', 'Priazovske');

console.log(f.get('name'));
console.log(f.get('age'));
console.log(f.get('address'));

f.set('name', 'Bob');
console.log(f.get('name'));

f.remove('city');
console.log(f.get('city'));    
