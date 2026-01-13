To install dependencies:
```sh
bun install
```

To run:
```sh
bun run dev
```

open http://localhost:3000


Memory leak example with Hono OpenAPI

run the following command to start the server:
```sh
bun run dev
```
run the following command to test the memory leak:
```sh
 k6 run test.ts
 ```
 
 go to localhost:3000 
 
 it will generate a heapdump.

Retry several times and observe the memory usage increasing over time.
