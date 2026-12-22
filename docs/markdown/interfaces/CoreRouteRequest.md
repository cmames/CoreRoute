[**coreroute**](../README.md)

***

[coreroute](../globals.md) / CoreRouteRequest

# Interface: CoreRouteRequest

Defined in: [src/core-route.ts:24](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L24)

Extended HTTP request interface used by CoreRoute handlers and error hooks.
Isolates CoreRoute-specific properties without mutating Node.js's global `http.IncomingMessage`.

## Extends

- `IncomingMessage`

## Properties

### ~~aborted~~

> **aborted**: `boolean`

Defined in: node\_modules/@types/node/http.d.ts:1229

The `message.aborted` property will be `true` if the request has
been aborted.

#### Since

v10.1.0

#### Deprecated

Since v17.0.0,v16.12.0 - Check `message.destroyed` from <a href="stream.html#class-streamreadable" class="type">stream.Readable</a>.

#### Inherited from

`http.IncomingMessage.aborted`

***

### body?

> `optional` **body?**: `unknown`

Defined in: [src/core-route.ts:39](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L39)

Optional parsed request body populated by body-parsing guards such as `CoreRoute.parseJson()`.

***

### closed

> `readonly` **closed**: `boolean`

Defined in: node\_modules/@types/node/stream.d.ts:168

Is `true` after `'close'` has been emitted.

#### Since

v18.0.0

#### Inherited from

`http.IncomingMessage.closed`

***

### complete

> **complete**: `boolean`

Defined in: node\_modules/@types/node/http.d.ts:1264

The `message.complete` property will be `true` if a complete HTTP message has
been received and successfully parsed.

This property is particularly useful as a means of determining if a client or
server fully transmitted a message before a connection was terminated:

```js
const req = http.request({
  host: '127.0.0.1',
  port: 8080,
  method: 'POST',
}, (res) => {
  res.resume();
  res.on('end', () => {
    if (!res.complete)
      console.error(
        'The connection was terminated while the message was still being sent');
  });
});
```

#### Since

v0.3.0

#### Inherited from

`http.IncomingMessage.complete`

***

### ~~connection~~

> **connection**: `Socket`

Defined in: node\_modules/@types/node/http.d.ts:1270

Alias for `message.socket`.

#### Since

v0.1.90

#### Deprecated

Since v16.0.0 - Use `socket`.

#### Inherited from

`http.IncomingMessage.connection`

***

### destroyed

> **destroyed**: `boolean`

Defined in: node\_modules/@types/node/stream.d.ts:163

Is `true` after `readable.destroy()` has been called.

#### Since

v8.0.0

#### Inherited from

`http.IncomingMessage.destroyed`

***

### errored

> `readonly` **errored**: `Error` \| `null`

Defined in: node\_modules/@types/node/stream.d.ts:173

Returns error if the stream has been destroyed with an error.

#### Since

v18.0.0

#### Inherited from

`http.IncomingMessage.errored`

***

### headers

> **headers**: `IncomingHttpHeaders`

Defined in: node\_modules/@types/node/http.d.ts:1310

The request/response headers object.

Key-value pairs of header names and values. Header names are lower-cased.

```js
// Prints something like:
//
// { 'user-agent': 'curl/7.22.0',
//   host: '127.0.0.1:8000',
//   accept: '*' }
console.log(request.headers);
```

Duplicates in raw headers are handled in the following ways, depending on the
header name:

* Duplicates of `age`, `authorization`, `content-length`, `content-type`, `etag`, `expires`, `from`, `host`, `if-modified-since`, `if-unmodified-since`, `last-modified`, `location`,
`max-forwards`, `proxy-authorization`, `referer`, `retry-after`, `server`, or `user-agent` are discarded.
To allow duplicate values of the headers listed above to be joined,
use the option `joinDuplicateHeaders` in [request](https://nodejs.org/api/http.html#httprequesturl-options-callback) and [createServer](https://nodejs.org/api/http.html#httpcreateserveroptions-requestlistener). See RFC 9110 Section 5.3 for more
information.
* `set-cookie` is always an array. Duplicates are added to the array.
* For duplicate `cookie` headers, the values are joined together with `; `.
* For all other headers, the values are joined together with `, `.

#### Since

v0.1.5

#### Inherited from

`http.IncomingMessage.headers`

***

### headersDistinct

> **headersDistinct**: `Dict`\<`string`[]\>

Defined in: node\_modules/@types/node/http.d.ts:1325

Similar to `message.headers`, but there is no join logic and the values are
always arrays of strings, even for headers received just once.

```js
// Prints something like:
//
// { 'user-agent': ['curl/7.22.0'],
//   host: ['127.0.0.1:8000'],
//   accept: ['*'] }
console.log(request.headersDistinct);
```

#### Since

v18.3.0, v16.17.0

#### Inherited from

`http.IncomingMessage.headersDistinct`

***

### httpVersion

> **httpVersion**: `string`

Defined in: node\_modules/@types/node/http.d.ts:1238

In case of server request, the HTTP version sent by the client. In the case of
client response, the HTTP version of the connected-to server.
Probably either `'1.1'` or `'1.0'`.

Also `message.httpVersionMajor` is the first integer and `message.httpVersionMinor` is the second.

#### Since

v0.1.1

#### Inherited from

`http.IncomingMessage.httpVersion`

***

### httpVersionMajor

> **httpVersionMajor**: `number`

Defined in: node\_modules/@types/node/http.d.ts:1239

#### Inherited from

`http.IncomingMessage.httpVersionMajor`

***

### httpVersionMinor

> **httpVersionMinor**: `number`

Defined in: node\_modules/@types/node/http.d.ts:1240

#### Inherited from

`http.IncomingMessage.httpVersionMinor`

***

### method?

> `optional` **method?**: `string`

Defined in: node\_modules/@types/node/http.d.ts:1405

**Only valid for request obtained from [Server](https://nodejs.org/api/http.html#class-httpserver).**

The request method as a string. Read only. Examples: `'GET'`, `'DELETE'`.

#### Since

v0.1.1

#### Inherited from

`http.IncomingMessage.method`

***

### params

> **params**: `Record`\<`string`, `string`\>

Defined in: [src/core-route.ts:28](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L28)

Object storing route parameters extracted from the URL path during dynamic routing.

***

### payload?

> `optional` **payload?**: `Record`\<`string`, `unknown`\>

Defined in: [src/core-route.ts:45](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L45)

Optional object used by guards or middlewares to attach request-scoped data
(such as a decoded JWT payload or authenticated user details) for downstream handlers.

***

### query

> **query**: `Record`\<`string`, `string` \| `string`[]\>

Defined in: [src/core-route.ts:34](https://github.com/cmames/CoreRoute/blob/29ff5fd32d93df012c3ae083b57bc28b53987c8c/src/core-route.ts#L34)

Object storing query string parameters parsed from the request URL.
Repeated keys are automatically grouped into a string array.

***

### rawHeaders

> **rawHeaders**: `string`[]

Defined in: node\_modules/@types/node/http.d.ts:1350

The raw request/response headers list exactly as they were received.

The keys and values are in the same list. It is _not_ a
list of tuples. So, the even-numbered offsets are key values, and the
odd-numbered offsets are the associated values.

Header names are not lowercased, and duplicates are not merged.

```js
// Prints something like:
//
// [ 'user-agent',
//   'this is invalid because there can be only one',
//   'User-Agent',
//   'curl/7.22.0',
//   'Host',
//   '127.0.0.1:8000',
//   'ACCEPT',
//   '*' ]
console.log(request.rawHeaders);
```

#### Since

v0.11.6

#### Inherited from

`http.IncomingMessage.rawHeaders`

***

### rawTrailers

> **rawTrailers**: `string`[]

Defined in: node\_modules/@types/node/http.d.ts:1368

The raw request/response trailer keys and values exactly as they were
received. Only populated at the `'end'` event.

#### Since

v0.11.6

#### Inherited from

`http.IncomingMessage.rawTrailers`

***

### readable

> **readable**: `boolean`

Defined in: node\_modules/@types/node/stream.d.ts:120

Is `true` if it is safe to call [read](#read), which means
the stream has not been destroyed or emitted `'error'` or `'end'`.

#### Since

v11.4.0

#### Inherited from

`http.IncomingMessage.readable`

***

### readableAborted

> `readonly` **readableAborted**: `boolean`

Defined in: node\_modules/@types/node/stream.d.ts:114

Returns whether the stream was destroyed or errored before emitting `'end'`.

#### Since

v16.8.0

#### Inherited from

`http.IncomingMessage.readableAborted`

***

### readableDidRead

> `readonly` **readableDidRead**: `boolean`

Defined in: node\_modules/@types/node/stream.d.ts:125

Returns whether `'data'` has been emitted.

#### Since

v16.7.0, v14.18.0

#### Inherited from

`http.IncomingMessage.readableDidRead`

***

### readableEncoding

> `readonly` **readableEncoding**: `BufferEncoding` \| `null`

Defined in: node\_modules/@types/node/stream.d.ts:130

Getter for the property `encoding` of a given `Readable` stream. The `encoding` property can be set using the [setEncoding](#setencoding) method.

#### Since

v12.7.0

#### Inherited from

`http.IncomingMessage.readableEncoding`

***

### readableEnded

> `readonly` **readableEnded**: `boolean`

Defined in: node\_modules/@types/node/stream.d.ts:135

Becomes `true` when [`'end'`](https://nodejs.org/docs/latest-v26.x/api/stream.html#event-end) event is emitted.

#### Since

v12.9.0

#### Inherited from

`http.IncomingMessage.readableEnded`

***

### readableFlowing

> **readableFlowing**: `boolean` \| `null`

Defined in: node\_modules/@types/node/stream.d.ts:141

This property reflects the current state of a `Readable` stream as described
in the [Three states](https://nodejs.org/docs/latest-v26.x/api/stream.html#three-states) section.

#### Since

v9.4.0

#### Inherited from

`http.IncomingMessage.readableFlowing`

***

### readableHighWaterMark

> `readonly` **readableHighWaterMark**: `number`

Defined in: node\_modules/@types/node/stream.d.ts:146

Returns the value of `highWaterMark` passed when creating this `Readable`.

#### Since

v9.3.0

#### Inherited from

`http.IncomingMessage.readableHighWaterMark`

***

### readableLength

> `readonly` **readableLength**: `number`

Defined in: node\_modules/@types/node/stream.d.ts:153

This property contains the number of bytes (or objects) in the queue
ready to be read. The value provides introspection data regarding
the status of the `highWaterMark`.

#### Since

v9.4.0

#### Inherited from

`http.IncomingMessage.readableLength`

***

### readableObjectMode

> `readonly` **readableObjectMode**: `boolean`

Defined in: node\_modules/@types/node/stream.d.ts:158

Getter for the property `objectMode` of a given `Readable` stream.

#### Since

v12.3.0

#### Inherited from

`http.IncomingMessage.readableObjectMode`

***

### signal

> `readonly` **signal**: `AbortSignal`

Defined in: node\_modules/@types/node/http.d.ts:1398

An `AbortSignal` that is aborted when the underlying socket closes or the
request is destroyed. The signal is created lazily on first access — no
`AbortController` is allocated for requests that never use this property.

This is useful for cancelling downstream asynchronous work such as database
queries or `fetch` calls when a client disconnects mid-request.

```js
import http from 'node:http';

http.createServer(async (req, res) => {
  try {
    const data = await fetch('https://example.com/api', { signal: req.signal });
    res.end(JSON.stringify(await data.json()));
  } catch (err) {
    if (err.name === 'AbortError') return;
    res.statusCode = 500;
    res.end('Internal Server Error');
  }
}).listen(3000);
```

#### Since

v26.1.0

#### Inherited from

`http.IncomingMessage.signal`

***

### socket

> **socket**: `Socket`

Defined in: node\_modules/@types/node/http.d.ts:1282

The `net.Socket` object associated with the connection.

With HTTPS support, use `request.socket.getPeerCertificate()` to obtain the
client's authentication details.

This property is guaranteed to be an instance of the `net.Socket` class,
a subclass of `stream.Duplex`, unless the user specified a socket
type other than `net.Socket` or internally nulled.

#### Since

v0.3.0

#### Inherited from

`http.IncomingMessage.socket`

***

### statusCode?

> `optional` **statusCode?**: `number`

Defined in: node\_modules/@types/node/http.d.ts:1455

**Only valid for response obtained from [ClientRequest](https://nodejs.org/api/http.html#class-httphttpclientrequest).**

The 3-digit HTTP response status code. E.G. `404`.

#### Since

v0.1.1

#### Inherited from

`http.IncomingMessage.statusCode`

***

### statusMessage?

> `optional` **statusMessage?**: `string`

Defined in: node\_modules/@types/node/http.d.ts:1462

**Only valid for response obtained from [ClientRequest](https://nodejs.org/api/http.html#class-httphttpclientrequest).**

The HTTP response status message (reason phrase). E.G. `OK` or `Internal Server Error`.

#### Since

v0.11.10

#### Inherited from

`http.IncomingMessage.statusMessage`

***

### trailers

> **trailers**: `Dict`\<`string`\>

Defined in: node\_modules/@types/node/http.d.ts:1355

The request/response trailers object. Only populated at the `'end'` event.

#### Since

v0.3.0

#### Inherited from

`http.IncomingMessage.trailers`

***

### trailersDistinct

> **trailersDistinct**: `Dict`\<`string`[]\>

Defined in: node\_modules/@types/node/http.d.ts:1362

Similar to `message.trailers`, but there is no join logic and the values are
always arrays of strings, even for headers received just once.
Only populated at the `'end'` event.

#### Since

v18.3.0, v16.17.0

#### Inherited from

`http.IncomingMessage.trailersDistinct`

***

### url?

> `optional` **url?**: `string`

Defined in: node\_modules/@types/node/http.d.ts:1448

**Only valid for request obtained from [Server](https://nodejs.org/api/http.html#class-httpserver).**

Request URL string. This contains only the URL that is present in the actual
HTTP request. Take the following request:

```http
GET /status?name=ryan HTTP/1.1
Accept: text/plain
```

To parse the URL into its parts:

```js
new URL(`http://${process.env.HOST ?? 'localhost'}${request.url}`);
```

When `request.url` is `'/status?name=ryan'` and `process.env.HOST` is undefined:

```console
$ node
> new URL(`http://${process.env.HOST ?? 'localhost'}${request.url}`);
URL {
  href: 'http://localhost/status?name=ryan',
  origin: 'http://localhost',
  protocol: 'http:',
  username: '',
  password: '',
  host: 'localhost',
  hostname: 'localhost',
  port: '',
  pathname: '/status',
  search: '?name=ryan',
  searchParams: URLSearchParams { 'name' => 'ryan' },
  hash: ''
}
```

Ensure that you set `process.env.HOST` to the server's host name, or consider replacing this part entirely. If using `req.headers.host`, ensure proper
validation is used, as clients may specify a custom `Host` header.

#### Since

v0.1.90

#### Inherited from

`http.IncomingMessage.url`

## Methods

### \_construct()?

> `optional` **\_construct**(`callback`): `void`

Defined in: node\_modules/@types/node/stream.d.ts:174

#### Parameters

##### callback

(`error?`) => `void`

#### Returns

`void`

#### Inherited from

`http.IncomingMessage._construct`

***

### \_destroy()

> **\_destroy**(`error`, `callback`): `void`

Defined in: node\_modules/@types/node/stream.d.ts:637

#### Parameters

##### error

`Error` \| `null`

##### callback

(`error?`) => `void`

#### Returns

`void`

#### Inherited from

`http.IncomingMessage._destroy`

***

### \_read()

> **\_read**(`size`): `void`

Defined in: node\_modules/@types/node/stream.d.ts:175

#### Parameters

##### size

`number`

#### Returns

`void`

#### Inherited from

`http.IncomingMessage._read`

***

### \[asyncDispose\]()

> **\[asyncDispose\]**(): `Promise`\<`void`\>

Defined in: node\_modules/@types/node/stream.d.ts:691

Calls `readable.destroy()` with an `AbortError` and returns
a promise that fulfills when the stream is finished.

#### Returns

`Promise`\<`void`\>

#### Since

v20.4.0

#### Inherited from

`http.IncomingMessage.[asyncDispose]`

***

### \[asyncIterator\]()

> **\[asyncIterator\]**(): `AsyncIterator`\<`any`\>

Defined in: node\_modules/@types/node/stream.d.ts:654

#### Returns

`AsyncIterator`\<`any`\>

`AsyncIterator` to fully consume the stream.

#### Since

v10.0.0

#### Inherited from

`http.IncomingMessage.[asyncIterator]`

***

### \[captureRejectionSymbol\]()?

> `optional` **\[captureRejectionSymbol\]**(`error`, `event`, ...`args`): `void`

Defined in: node\_modules/@types/node/events.d.ts:87

The `Symbol.for('nodejs.rejection')` method is called in case a
promise rejection happens when emitting an event and
`captureRejections` is enabled on the emitter.
It is possible to use `events.captureRejectionSymbol` in
place of `Symbol.for('nodejs.rejection')`.

```js
import { EventEmitter, captureRejectionSymbol } from 'node:events';

class MyClass extends EventEmitter {
  constructor() {
    super({ captureRejections: true });
  }

  [captureRejectionSymbol](err, event, ...args) {
    console.log('rejection happened for', event, 'with', err, ...args);
    this.destroy(err);
  }

  destroy(err) {
    // Tear the resource down here.
  }
}
```

#### Parameters

##### error

`Error`

##### event

`string` \| `symbol`

##### args

...`any`[]

#### Returns

`void`

#### Since

v13.4.0, v12.16.0

#### Inherited from

`http.IncomingMessage.[captureRejectionSymbol]`

***

### \[toAsyncStreamable\]()

> **\[toAsyncStreamable\]**(): `ByteReadableStream`

Defined in: node\_modules/@types/node/stream.d.ts:685

When the `--experimental-stream-iter` flag is enabled, `Readable` streams
implement the `Stream.toAsyncStreamable` protocol, enabling efficient
consumption by the `stream/iter` API.

This provides a batched async iterator that drains the stream's internal
buffer into `Uint8Array[]` batches, amortizing the per-chunk Promise overhead
of the standard `Symbol.asyncIterator` path. For byte-mode streams, chunks
are yielded directly as `Buffer` instances (which are `Uint8Array` subclasses).
For object-mode or encoded streams, each chunk is normalized to `Uint8Array`
before batching.

The returned iterator is tagged as a validated source, so `from()`
passes it through without additional normalization.

```js
import { Readable } from 'node:stream';
import { text, from } from 'node:stream/iter';

const readable = new Readable({
  read() { this.push('hello'); this.push(null); },
});

// Readable is automatically consumed via toAsyncStreamable
console.log(await text(from(readable))); // 'hello'
```

Without the `--experimental-stream-iter` flag, calling this method throws
`ERR_STREAM_ITER_MISSING_FLAG`.

#### Returns

`ByteReadableStream`

#### Inherited from

`http.IncomingMessage.[toAsyncStreamable]`

***

### addListener()

#### Call Signature

> **addListener**\<`E`\>(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1470

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName

`E`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.addListener`

#### Call Signature

> **addListener**(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1474

##### Parameters

###### eventName

`string` \| `symbol`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.addListener`

***

### compose()

> **compose**(`stream`, `options?`): `Duplex`

Defined in: node\_modules/@types/node/stream.d.ts:486

```js
import { Readable } from 'node:stream';

async function* splitToWords(source) {
  for await (const chunk of source) {
    const words = String(chunk).split(' ');

    for (const word of words) {
      yield word;
    }
  }
}

const wordsStream = Readable.from(['text passed through', 'composed stream']).compose(splitToWords);
const words = await wordsStream.toArray();

console.log(words); // prints ['text', 'passed', 'through', 'composed', 'stream']
```

`readable.compose(s)` is equivalent to `stream.compose(readable, s)`.

This method also allows for an `AbortSignal` to be provided, which will destroy
the composed stream when aborted.

See [`stream.compose(...streams)`](https://nodejs.org/docs/latest-v26.x/api/stream.html#streamcomposestreams) for more information.

#### Parameters

##### stream

`WritableStream` \| `TransformStream`\<`any`, `any`\> \| `WritableStream`\<`any`\> \| ((`source`) => `void`)

##### options?

`Abortable`

#### Returns

`Duplex`

a stream composed with the stream `stream`.

#### Since

v19.1.0, v18.13.0

#### Inherited from

`http.IncomingMessage.compose`

***

### destroy()

> **destroy**(`error?`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1468

Calls `destroy()` on the socket that received the `IncomingMessage`. If `error` is provided, an `'error'` event is emitted on the socket and `error` is passed
as an argument to any listeners on the event.

#### Parameters

##### error?

`Error`

#### Returns

`this`

#### Since

v0.3.0

#### Inherited from

`http.IncomingMessage.destroy`

***

### drop()

> **drop**(`limit`, `options?`): `Readable`

Defined in: node\_modules/@types/node/stream.d.ts:609

This method returns a new stream with the first *limit* chunks dropped from the start.

#### Parameters

##### limit

`number`

the number of chunks to drop from the readable.

##### options?

`Abortable`

#### Returns

`Readable`

a stream with *limit* chunks dropped from the start.

#### Since

v17.5.0

#### Inherited from

`http.IncomingMessage.drop`

***

### emit()

#### Call Signature

> **emit**\<`E`\>(`eventName`, ...`args`): `boolean`

Defined in: node\_modules/@types/node/http.d.ts:1475

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName

`E`

###### args

...`IncomingMessageEventMap`\[`E`\]

##### Returns

`boolean`

##### Inherited from

`http.IncomingMessage.emit`

#### Call Signature

> **emit**(`eventName`, ...`args`): `boolean`

Defined in: node\_modules/@types/node/http.d.ts:1476

##### Parameters

###### eventName

`string` \| `symbol`

###### args

...`any`[]

##### Returns

`boolean`

##### Inherited from

`http.IncomingMessage.emit`

***

### eventNames()

> **eventNames**(): (`string` \| `symbol`)[]

Defined in: node\_modules/@types/node/events.d.ts:154

Returns an array listing the events for which the emitter has registered
listeners.

```js
import { EventEmitter } from 'node:events';

const myEE = new EventEmitter();
myEE.on('foo', () => {});
myEE.on('bar', () => {});

const sym = Symbol('symbol');
myEE.on(sym, () => {});

console.log(myEE.eventNames());
// Prints: [ 'foo', 'bar', Symbol(symbol) ]
```

#### Returns

(`string` \| `symbol`)[]

#### Since

v6.0.0

#### Inherited from

`http.IncomingMessage.eventNames`

***

### every()

> **every**(`fn`, `options?`): `Promise`\<`boolean`\>

Defined in: node\_modules/@types/node/stream.d.ts:585

This method is similar to `Array.prototype.every` and calls *fn* on each chunk in the stream
to check if all awaited return values are truthy value for *fn*. Once an *fn* call on a chunk
`await`ed return value is falsy, the stream is destroyed and the promise is fulfilled with `false`.
If all of the *fn* calls on the chunks return a truthy value, the promise is fulfilled with `true`.

#### Parameters

##### fn

(`data`, `options?`) => `boolean` \| `Promise`\<`boolean`\>

a function to call on each chunk of the stream. Async or not.

##### options?

`Pick`\<`ReadableOperatorOptions`, `"concurrency"` \| `"signal"`\>

#### Returns

`Promise`\<`boolean`\>

a promise evaluating to `true` if *fn* returned a truthy value for every one of the chunks.

#### Since

v17.5.0

#### Inherited from

`http.IncomingMessage.every`

***

### filter()

> **filter**(`fn`, `options?`): `Readable`

Defined in: node\_modules/@types/node/stream.d.ts:513

This method allows filtering the stream. For each chunk in the stream the *fn* function will be called
and if it returns a truthy value, the chunk will be passed to the result stream.
If the *fn* function returns a promise - that promise will be `await`ed.

#### Parameters

##### fn

(`data`, `options?`) => `boolean` \| `Promise`\<`boolean`\>

a function to filter chunks from the stream. Async or not.

##### options?

`ReadableOperatorOptions`

#### Returns

`Readable`

a stream filtered with the predicate *fn*.

#### Since

v17.4.0, v16.14.0

#### Inherited from

`http.IncomingMessage.filter`

***

### find()

#### Call Signature

> **find**\<`T`\>(`fn`, `options?`): `Promise`\<`T` \| `undefined`\>

Defined in: node\_modules/@types/node/stream.d.ts:568

This method is similar to `Array.prototype.find` and calls *fn* on each chunk in the stream
to find a chunk with a truthy value for *fn*. Once an *fn* call's awaited return value is truthy,
the stream is destroyed and the promise is fulfilled with value for which *fn* returned a truthy value.
If all of the *fn* calls on the chunks return a falsy value, the promise is fulfilled with `undefined`.

##### Type Parameters

###### T

`T`

##### Parameters

###### fn

(`data`, `options?`) => `data is T`

a function to call on each chunk of the stream. Async or not.

###### options?

`Pick`\<`ReadableOperatorOptions`, `"concurrency"` \| `"signal"`\>

##### Returns

`Promise`\<`T` \| `undefined`\>

a promise evaluating to the first chunk for which *fn* evaluated with a truthy value,
or `undefined` if no element was found.

##### Since

v17.5.0

##### Inherited from

`http.IncomingMessage.find`

#### Call Signature

> **find**(`fn`, `options?`): `Promise`\<`any`\>

Defined in: node\_modules/@types/node/stream.d.ts:572

This method is similar to `Array.prototype.find` and calls *fn* on each chunk in the stream
to find a chunk with a truthy value for *fn*. Once an *fn* call's awaited return value is truthy,
the stream is destroyed and the promise is fulfilled with value for which *fn* returned a truthy value.
If all of the *fn* calls on the chunks return a falsy value, the promise is fulfilled with `undefined`.

##### Parameters

###### fn

(`data`, `options?`) => `boolean` \| `Promise`\<`boolean`\>

a function to call on each chunk of the stream. Async or not.

###### options?

`Pick`\<`ReadableOperatorOptions`, `"concurrency"` \| `"signal"`\>

##### Returns

`Promise`\<`any`\>

a promise evaluating to the first chunk for which *fn* evaluated with a truthy value,
or `undefined` if no element was found.

##### Since

v17.5.0

##### Inherited from

`http.IncomingMessage.find`

***

### flatMap()

> **flatMap**(`fn`, `options?`): `Readable`

Defined in: node\_modules/@types/node/stream.d.ts:599

This method returns a new stream by applying the given callback to each chunk of the stream
and then flattening the result.

It is possible to return a stream or another iterable or async iterable from *fn* and the result streams
will be merged (flattened) into the returned stream.

#### Parameters

##### fn

(`data`, `options?`) => `any`

a function to map over every chunk in the stream. May be async. May be a stream or generator.

##### options?

`Pick`\<`ReadableOperatorOptions`, `"concurrency"` \| `"signal"`\>

#### Returns

`Readable`

a stream flat-mapped with the function *fn*.

#### Since

v17.5.0

#### Inherited from

`http.IncomingMessage.flatMap`

***

### forEach()

> **forEach**(`fn`, `options?`): `Promise`\<`void`\>

Defined in: node\_modules/@types/node/stream.d.ts:532

This method allows iterating a stream. For each chunk in the stream the *fn* function will be called.
If the *fn* function returns a promise - that promise will be `await`ed.

This method is different from `for await...of` loops in that it can optionally process chunks concurrently.
In addition, a `forEach` iteration can only be stopped by having passed a `signal` option
and aborting the related AbortController while `for await...of` can be stopped with `break` or `return`.
In either case the stream will be destroyed.

This method is different from listening to the `'data'` event in that it uses the `readable` event
in the underlying machinary and can limit the number of concurrent *fn* calls.

#### Parameters

##### fn

(`data`, `options?`) => `void` \| `Promise`\<`void`\>

a function to call on each chunk of the stream. Async or not.

##### options?

`Pick`\<`ReadableOperatorOptions`, `"concurrency"` \| `"signal"`\>

#### Returns

`Promise`\<`void`\>

a promise for when the stream has finished.

#### Since

v17.5.0

#### Inherited from

`http.IncomingMessage.forEach`

***

### getMaxListeners()

> **getMaxListeners**(): `number`

Defined in: node\_modules/@types/node/events.d.ts:161

Returns the current max listener value for the `EventEmitter` which is either
set by `emitter.setMaxListeners(n)` or defaults to
`events.defaultMaxListeners`.

#### Returns

`number`

#### Since

v1.0.0

#### Inherited from

`http.IncomingMessage.getMaxListeners`

***

### isPaused()

> **isPaused**(): `boolean`

Defined in: node\_modules/@types/node/stream.d.ts:336

The `readable.isPaused()` method returns the current operating state of the `Readable`.
This is used primarily by the mechanism that underlies the `readable.pipe()` method.
In most typical cases, there will be no reason to use this method directly.

```js
const readable = new stream.Readable();

readable.isPaused(); // === false
readable.pause();
readable.isPaused(); // === true
readable.resume();
readable.isPaused(); // === false
```

#### Returns

`boolean`

#### Since

v0.11.14

#### Inherited from

`http.IncomingMessage.isPaused`

***

### iterator()

> **iterator**(`options?`): `AsyncIterator`\<`any`\>

Defined in: node\_modules/@types/node/stream.d.ts:496

The iterator created by this method gives users the option to cancel the destruction
of the stream if the `for await...of` loop is exited by `return`, `break`, or `throw`,
or if the iterator should destroy the stream if the stream emitted an error during iteration.

#### Parameters

##### options?

`ReadableIteratorOptions`

#### Returns

`AsyncIterator`\<`any`\>

#### Since

v16.3.0

#### Inherited from

`http.IncomingMessage.iterator`

***

### listenerCount()

#### Call Signature

> **listenerCount**\<`E`\>(`eventName`, `listener?`): `number`

Defined in: node\_modules/@types/node/http.d.ts:1477

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName

`E`

###### listener?

(...`args`) => `void`

##### Returns

`number`

##### Inherited from

`http.IncomingMessage.listenerCount`

#### Call Signature

> **listenerCount**(`eventName`, `listener?`): `number`

Defined in: node\_modules/@types/node/http.d.ts:1481

##### Parameters

###### eventName

`string` \| `symbol`

###### listener?

(...`args`) => `void`

##### Returns

`number`

##### Inherited from

`http.IncomingMessage.listenerCount`

***

### listeners()

#### Call Signature

> **listeners**\<`E`\>(`eventName`): ((...`args`) => `void`)[]

Defined in: node\_modules/@types/node/http.d.ts:1482

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName

`E`

##### Returns

((...`args`) => `void`)[]

##### Inherited from

`http.IncomingMessage.listeners`

#### Call Signature

> **listeners**(`eventName`): ((...`args`) => `void`)[]

Defined in: node\_modules/@types/node/http.d.ts:1485

##### Parameters

###### eventName

`string` \| `symbol`

##### Returns

((...`args`) => `void`)[]

##### Inherited from

`http.IncomingMessage.listeners`

***

### map()

> **map**(`fn`, `options?`): `Readable`

Defined in: node\_modules/@types/node/stream.d.ts:504

This method allows mapping over the stream. The *fn* function will be called for every chunk in the stream.
If the *fn* function returns a promise - that promise will be `await`ed before being passed to the result stream.

#### Parameters

##### fn

(`data`, `options?`) => `any`

a function to map over every chunk in the stream. Async or not.

##### options?

`ReadableOperatorOptions`

#### Returns

`Readable`

a stream mapped with the function *fn*.

#### Since

v17.4.0, v16.14.0

#### Inherited from

`http.IncomingMessage.map`

***

### off()

#### Call Signature

> **off**\<`E`\>(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1486

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName

`E`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.off`

#### Call Signature

> **off**(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1490

##### Parameters

###### eventName

`string` \| `symbol`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.off`

***

### on()

#### Call Signature

> **on**\<`E`\>(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1491

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName

`E`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.on`

#### Call Signature

> **on**(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1495

##### Parameters

###### eventName

`string` \| `symbol`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.on`

***

### once()

#### Call Signature

> **once**\<`E`\>(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1496

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName

`E`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.once`

#### Call Signature

> **once**(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1500

##### Parameters

###### eventName

`string` \| `symbol`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.once`

***

### pause()

> **pause**(): `this`

Defined in: node\_modules/@types/node/stream.d.ts:300

The `readable.pause()` method will cause a stream in flowing mode to stop
emitting `'data'` events, switching out of flowing mode. Any data that
becomes available will remain in the internal buffer.

```js
const readable = getReadableStreamSomehow();
readable.on('data', (chunk) => {
  console.log(`Received ${chunk.length} bytes of data.`);
  readable.pause();
  console.log('There will be no additional data for 1 second.');
  setTimeout(() => {
    console.log('Now data will start flowing again.');
    readable.resume();
  }, 1000);
});
```

The `readable.pause()` method has no effect if there is a `'readable'` event listener.

#### Returns

`this`

#### Since

v0.9.4

#### Inherited from

`http.IncomingMessage.pause`

***

### pipe()

> **pipe**\<`T`\>(`destination`, `options?`): `T`

Defined in: node\_modules/@types/node/stream.d.ts:11

#### Type Parameters

##### T

`T` *extends* `WritableStream`

#### Parameters

##### destination

`T`

##### options?

`PipeOptions`

#### Returns

`T`

#### Since

v0.9.4

#### Inherited from

`http.IncomingMessage.pipe`

***

### prependListener()

#### Call Signature

> **prependListener**\<`E`\>(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1501

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName

`E`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.prependListener`

#### Call Signature

> **prependListener**(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1505

##### Parameters

###### eventName

`string` \| `symbol`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.prependListener`

***

### prependOnceListener()

#### Call Signature

> **prependOnceListener**\<`E`\>(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1506

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName

`E`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.prependOnceListener`

#### Call Signature

> **prependOnceListener**(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1510

##### Parameters

###### eventName

`string` \| `symbol`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.prependOnceListener`

***

### push()

> **push**(`chunk`, `encoding?`): `boolean`

Defined in: node\_modules/@types/node/stream.d.ts:456

#### Parameters

##### chunk

`any`

##### encoding?

`BufferEncoding`

#### Returns

`boolean`

#### Inherited from

`http.IncomingMessage.push`

***

### rawListeners()

#### Call Signature

> **rawListeners**\<`E`\>(`eventName`): ((...`args`) => `void`)[]

Defined in: node\_modules/@types/node/http.d.ts:1511

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName

`E`

##### Returns

((...`args`) => `void`)[]

##### Inherited from

`http.IncomingMessage.rawListeners`

#### Call Signature

> **rawListeners**(`eventName`): ((...`args`) => `void`)[]

Defined in: node\_modules/@types/node/http.d.ts:1514

##### Parameters

###### eventName

`string` \| `symbol`

##### Returns

((...`args`) => `void`)[]

##### Inherited from

`http.IncomingMessage.rawListeners`

***

### read()

> **read**(`size?`): `any`

Defined in: node\_modules/@types/node/stream.d.ts:253

The `readable.read()` method reads data out of the internal buffer and
returns it. If no data is available to be read, `null` is returned. By default,
the data is returned as a `Buffer` object unless an encoding has been
specified using the `readable.setEncoding()` method or the stream is operating
in object mode.

The optional `size` argument specifies a specific number of bytes to read. If
`size` bytes are not available to be read, `null` will be returned _unless_ the
stream has ended, in which case all of the data remaining in the internal buffer
will be returned.

If the `size` argument is not specified, all of the data contained in the
internal buffer will be returned.

The `size` argument must be less than or equal to 1 GiB.

The `readable.read()` method should only be called on `Readable` streams
operating in paused mode. In flowing mode, `readable.read()` is called
automatically until the internal buffer is fully drained.

```js
const readable = getReadableStreamSomehow();

// 'readable' may be triggered multiple times as data is buffered in
readable.on('readable', () => {
  let chunk;
  console.log('Stream is readable (new data received in buffer)');
  // Use a loop to make sure we read all currently available data
  while (null !== (chunk = readable.read())) {
    console.log(`Read ${chunk.length} bytes of data...`);
  }
});

// 'end' will be triggered once when there is no more data available
readable.on('end', () => {
  console.log('Reached end of stream.');
});
```

Each call to `readable.read()` returns a chunk of data, or `null`. The chunks
are not concatenated. A `while` loop is necessary to consume all data
currently in the buffer. When reading a large file `.read()` may return `null`,
having consumed all buffered content so far, but there is still more data to
come not yet buffered. In this case a new `'readable'` event will be emitted
when there is more data in the buffer. Finally the `'end'` event will be
emitted when there is no more data to come.

Therefore to read a file's whole contents from a `readable`, it is necessary
to collect chunks across multiple `'readable'` events:

```js
const chunks = [];

readable.on('readable', () => {
  let chunk;
  while (null !== (chunk = readable.read())) {
    chunks.push(chunk);
  }
});

readable.on('end', () => {
  const content = chunks.join('');
});
```

A `Readable` stream in object mode will always return a single item from
a call to `readable.read(size)`, regardless of the value of the `size` argument.

If the `readable.read()` method returns a chunk of data, a `'data'` event will
also be emitted.

Calling [read](#read) after the `'end'` event has
been emitted will return `null`. No runtime error will be raised.

#### Parameters

##### size?

`number`

Optional argument to specify how much data to read.

#### Returns

`any`

#### Since

v0.9.4

#### Inherited from

`http.IncomingMessage.read`

***

### reduce()

#### Call Signature

> **reduce**\<`T`\>(`fn`): `Promise`\<`T`\>

Defined in: node\_modules/@types/node/stream.d.ts:631

This method calls *fn* on each chunk of the stream in order, passing it the result from the calculation
on the previous element. It returns a promise for the final value of the reduction.

If no *initial* value is supplied the first chunk of the stream is used as the initial value.
If the stream is empty, the promise is rejected with a `TypeError` with the `ERR_INVALID_ARGS` code property.

The reducer function iterates the stream element-by-element which means that there is no *concurrency* parameter
or parallelism. To perform a reduce concurrently, you can extract the async function to `readable.map` method.

##### Type Parameters

###### T

`T`

##### Parameters

###### fn

(`previous`, `data`, `options?`) => `T`

a reducer function to call over every chunk in the stream. Async or not.

##### Returns

`Promise`\<`T`\>

a promise for the final value of the reduction.

##### Since

v17.5.0

##### Inherited from

`http.IncomingMessage.reduce`

#### Call Signature

> **reduce**\<`T`\>(`fn`, `initial`, `options?`): `Promise`\<`T`\>

Defined in: node\_modules/@types/node/stream.d.ts:632

This method calls *fn* on each chunk of the stream in order, passing it the result from the calculation
on the previous element. It returns a promise for the final value of the reduction.

If no *initial* value is supplied the first chunk of the stream is used as the initial value.
If the stream is empty, the promise is rejected with a `TypeError` with the `ERR_INVALID_ARGS` code property.

The reducer function iterates the stream element-by-element which means that there is no *concurrency* parameter
or parallelism. To perform a reduce concurrently, you can extract the async function to `readable.map` method.

##### Type Parameters

###### T

`T`

##### Parameters

###### fn

(`previous`, `data`, `options?`) => `T`

a reducer function to call over every chunk in the stream. Async or not.

###### initial

`T`

the initial value to use in the reduction.

###### options?

`Abortable`

##### Returns

`Promise`\<`T`\>

a promise for the final value of the reduction.

##### Since

v17.5.0

##### Inherited from

`http.IncomingMessage.reduce`

***

### removeAllListeners()

#### Call Signature

> **removeAllListeners**\<`E`\>(`eventName?`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1516

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName?

`E`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.removeAllListeners`

#### Call Signature

> **removeAllListeners**(`eventName?`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1517

##### Parameters

###### eventName?

`string` \| `symbol`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.removeAllListeners`

***

### removeListener()

#### Call Signature

> **removeListener**\<`E`\>(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1518

##### Type Parameters

###### E

`E` *extends* keyof `IncomingMessageEventMap`

##### Parameters

###### eventName

`E`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.removeListener`

#### Call Signature

> **removeListener**(`eventName`, `listener`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1522

##### Parameters

###### eventName

`string` \| `symbol`

###### listener

(...`args`) => `void`

##### Returns

`this`

##### Inherited from

`http.IncomingMessage.removeListener`

***

### resume()

> **resume**(): `this`

Defined in: node\_modules/@types/node/stream.d.ts:319

The `readable.resume()` method causes an explicitly paused `Readable` stream to
resume emitting `'data'` events, switching the stream into flowing mode.

The `readable.resume()` method can be used to fully consume the data from a
stream without actually processing any of that data:

```js
getReadableStreamSomehow()
  .resume()
  .on('end', () => {
    console.log('Reached the end, but did not read anything.');
  });
```

The `readable.resume()` method has no effect if there is a `'readable'` event listener.

#### Returns

`this`

#### Since

v0.9.4

#### Inherited from

`http.IncomingMessage.resume`

***

### setEncoding()

> **setEncoding**(`encoding`): `this`

Defined in: node\_modules/@types/node/stream.d.ts:278

The `readable.setEncoding()` method sets the character encoding for
data read from the `Readable` stream.

By default, no encoding is assigned and stream data will be returned as `Buffer` objects. Setting an encoding causes the stream data
to be returned as strings of the specified encoding rather than as `Buffer` objects. For instance, calling `readable.setEncoding('utf8')` will cause the
output data to be interpreted as UTF-8 data, and passed as strings. Calling `readable.setEncoding('hex')` will cause the data to be encoded in hexadecimal
string format.

The `Readable` stream will properly handle multi-byte characters delivered
through the stream that would otherwise become improperly decoded if simply
pulled from the stream as `Buffer` objects.

```js
const readable = getReadableStreamSomehow();
readable.setEncoding('utf8');
readable.on('data', (chunk) => {
  assert.equal(typeof chunk, 'string');
  console.log('Got %d characters of string data:', chunk.length);
});
```

#### Parameters

##### encoding

`BufferEncoding`

The encoding to use.

#### Returns

`this`

#### Since

v0.9.4

#### Inherited from

`http.IncomingMessage.setEncoding`

***

### setMaxListeners()

> **setMaxListeners**(`n`): `this`

Defined in: node\_modules/@types/node/events.d.ts:436

By default `EventEmitter`s will print a warning if more than `10` listeners are
added for a particular event. This is a useful default that helps finding
memory leaks. The `emitter.setMaxListeners()` method allows the limit to be
modified for this specific `EventEmitter` instance. The value can be set to
`Infinity` (or `0`) to indicate an unlimited number of listeners.

Returns a reference to the `EventEmitter`, so that calls can be chained.

#### Parameters

##### n

`number`

#### Returns

`this`

#### Since

v0.3.5

#### Inherited from

`http.IncomingMessage.setMaxListeners`

***

### setTimeout()

> **setTimeout**(`msecs`, `callback?`): `this`

Defined in: node\_modules/@types/node/http.d.ts:1373

Calls `message.socket.setTimeout(msecs, callback)`.

#### Parameters

##### msecs

`number`

##### callback?

() => `void`

#### Returns

`this`

#### Since

v0.5.9

#### Inherited from

`http.IncomingMessage.setTimeout`

***

### some()

> **some**(`fn`, `options?`): `Promise`\<`boolean`\>

Defined in: node\_modules/@types/node/stream.d.ts:554

This method is similar to `Array.prototype.some` and calls *fn* on each chunk in the stream
until the awaited return value is `true` (or any truthy value). Once an *fn* call on a chunk
`await`ed return value is truthy, the stream is destroyed and the promise is fulfilled with `true`.
If none of the *fn* calls on the chunks return a truthy value, the promise is fulfilled with `false`.

#### Parameters

##### fn

(`data`, `options?`) => `boolean` \| `Promise`\<`boolean`\>

a function to call on each chunk of the stream. Async or not.

##### options?

`Pick`\<`ReadableOperatorOptions`, `"concurrency"` \| `"signal"`\>

#### Returns

`Promise`\<`boolean`\>

a promise evaluating to `true` if *fn* returned a truthy value for at least one of the chunks.

#### Since

v17.5.0

#### Inherited from

`http.IncomingMessage.some`

***

### take()

> **take**(`limit`, `options?`): `Readable`

Defined in: node\_modules/@types/node/stream.d.ts:616

This method returns a new stream with the first *limit* chunks.

#### Parameters

##### limit

`number`

the number of chunks to take from the readable.

##### options?

`Abortable`

#### Returns

`Readable`

a stream with *limit* chunks taken.

#### Since

v17.5.0

#### Inherited from

`http.IncomingMessage.take`

***

### toArray()

> **toArray**(`options?`): `Promise`\<`any`[]\>

Defined in: node\_modules/@types/node/stream.d.ts:544

This method allows easily obtaining the contents of a stream.

As this method reads the entire stream into memory, it negates the benefits of streams. It's intended
for interoperability and convenience, not as the primary way to consume streams.

#### Parameters

##### options?

`Abortable`

#### Returns

`Promise`\<`any`[]\>

a promise containing an array with the contents of the stream.

#### Since

v17.5.0

#### Inherited from

`http.IncomingMessage.toArray`

***

### unpipe()

> **unpipe**(`destination?`): `this`

Defined in: node\_modules/@types/node/stream.d.ts:363

The `readable.unpipe()` method detaches a `Writable` stream previously attached
using the [pipe](#pipe) method.

If the `destination` is not specified, then _all_ pipes are detached.

If the `destination` is specified, but no pipe is set up for it, then
the method does nothing.

```js
import fs from 'node:fs';
const readable = getReadableStreamSomehow();
const writable = fs.createWriteStream('file.txt');
// All the data from readable goes into 'file.txt',
// but only for the first second.
readable.pipe(writable);
setTimeout(() => {
  console.log('Stop writing to file.txt.');
  readable.unpipe(writable);
  console.log('Manually close the file stream.');
  writable.end();
}, 1000);
```

#### Parameters

##### destination?

`WritableStream`

Optional specific stream to unpipe

#### Returns

`this`

#### Since

v0.9.4

#### Inherited from

`http.IncomingMessage.unpipe`

***

### unshift()

> **unshift**(`chunk`, `encoding?`): `void`

Defined in: node\_modules/@types/node/stream.d.ts:429

Passing `chunk` as `null` signals the end of the stream (EOF) and behaves the
same as `readable.push(null)`, after which no more data can be written. The EOF
signal is put at the end of the buffer and any buffered data will still be
flushed.

The `readable.unshift()` method pushes a chunk of data back into the internal
buffer. This is useful in certain situations where a stream is being consumed by
code that needs to "un-consume" some amount of data that it has optimistically
pulled out of the source, so that the data can be passed on to some other party.

The `stream.unshift(chunk)` method cannot be called after the `'end'` event
has been emitted or a runtime error will be thrown.

Developers using `stream.unshift()` often should consider switching to
use of a `Transform` stream instead. See the `API for stream implementers` section for more information.

```js
// Pull off a header delimited by \n\n.
// Use unshift() if we get too much.
// Call the callback with (error, header, stream).
import { StringDecoder } from 'node:string_decoder';
function parseHeader(stream, callback) {
  stream.on('error', callback);
  stream.on('readable', onReadable);
  const decoder = new StringDecoder('utf8');
  let header = '';
  function onReadable() {
    let chunk;
    while (null !== (chunk = stream.read())) {
      const str = decoder.write(chunk);
      if (str.includes('\n\n')) {
        // Found the header boundary.
        const split = str.split(/\n\n/);
        header += split.shift();
        const remaining = split.join('\n\n');
        const buf = Buffer.from(remaining, 'utf8');
        stream.removeListener('error', callback);
        // Remove the 'readable' listener before unshifting.
        stream.removeListener('readable', onReadable);
        if (buf.length)
          stream.unshift(buf);
        // Now the body of the message can be read from the stream.
        callback(null, header, stream);
        return;
      }
      // Still reading the header.
      header += str;
    }
  }
}
```

Unlike [push](#push), `stream.unshift(chunk)` will not
end the reading process by resetting the internal reading state of the stream.
This can cause unexpected results if `readable.unshift()` is called during a
read (i.e. from within a [\_read](#_read) implementation on a
custom stream). Following the call to `readable.unshift()` with an immediate [push](#push) will reset the reading state appropriately,
however it is best to simply avoid calling `readable.unshift()` while in the
process of performing a read.

#### Parameters

##### chunk

`any`

Chunk of data to unshift onto the read queue. For streams not operating in object mode, `chunk` must
be a {string}, {Buffer}, {TypedArray}, {DataView} or `null`. For object mode streams, `chunk` may be any JavaScript value.

##### encoding?

`BufferEncoding`

Encoding of string chunks. Must be a valid `Buffer` encoding, such as `'utf8'` or `'ascii'`.

#### Returns

`void`

#### Since

v0.9.11

#### Inherited from

`http.IncomingMessage.unshift`

***

### wrap()

> **wrap**(`stream`): `this`

Defined in: node\_modules/@types/node/stream.d.ts:455

Prior to Node.js 0.10, streams did not implement the entire `node:stream` module API as it is currently defined. (See `Compatibility` for more
information.)

When using an older Node.js library that emits `'data'` events and has a [pause](#pause) method that is advisory only, the `readable.wrap()` method can be used to create a `Readable`
stream that uses
the old stream as its data source.

It will rarely be necessary to use `readable.wrap()` but the method has been
provided as a convenience for interacting with older Node.js applications and
libraries.

```js
import { OldReader } from './old-api-module.js';
import { Readable } from 'node:stream';
const oreader = new OldReader();
const myReader = new Readable().wrap(oreader);

myReader.on('readable', () => {
  myReader.read(); // etc.
});
```

#### Parameters

##### stream

`ReadableStream`

An "old style" readable stream

#### Returns

`this`

#### Since

v0.9.4

#### Inherited from

`http.IncomingMessage.wrap`
