[**coreroute**](../README.md)

***

[coreroute](../globals.md) / MimeTypes

# Class: MimeTypes

Defined in: [mime-type.ts:25](https://github.com/cmames/CoreRoute/blob/2321a2f3ce692b85f8184b538e97a27ab2bc12d1/src/mime-type.ts#L25)

## Constructors

### Constructor

> **new MimeTypes**(): `MimeTypes`

Defined in: [mime-type.ts:108](https://github.com/cmames/CoreRoute/blob/2321a2f3ce692b85f8184b538e97a27ab2bc12d1/src/mime-type.ts#L108)

Constructor for the MimeTypes class.<br>
Initializes a custom MIME types list.<br>

#### Returns

`MimeTypes`

## Methods

### addType()

> **addType**(`extension`, `mimeType`): `void`

Defined in: [mime-type.ts:210](https://github.com/cmames/CoreRoute/blob/2321a2f3ce692b85f8184b538e97a27ab2bc12d1/src/mime-type.ts#L210)

Adds or updates a MIME type for this instance only.

#### Parameters

##### extension

`string`

The file extension (e.g., 'custom').

##### mimeType

`string`

The MIME type string (e.g., 'application/x-custom').

#### Returns

`void`

***

### getMimeList()

> **getMimeList**(): [`MimeTypeMap`](../type-aliases/MimeTypeMap.md)

Defined in: [mime-type.ts:175](https://github.com/cmames/CoreRoute/blob/2321a2f3ce692b85f8184b538e97a27ab2bc12d1/src/mime-type.ts#L175)

Get the custom MIME type list.

#### Returns

[`MimeTypeMap`](../type-aliases/MimeTypeMap.md)

A dictionary (object) where keys are file extensions ...

***

### getMimeType()

> **getMimeType**(`file`): `string`

Defined in: [mime-type.ts:188](https://github.com/cmames/CoreRoute/blob/2321a2f3ce692b85f8184b538e97a27ab2bc12d1/src/mime-type.ts#L188)

Determines the MIME type of a file based on its extension.<br>
Uses a custom list of MIME types based on predefined list of common MIME types. If the extension is not recognized,<br>
it defaults to 'application/octet-stream'.<br>
<br>

#### Parameters

##### file

`string`

The path to the file.

#### Returns

`string`

The MIME type string for the file.
                 Defaults to 'application/octet-stream' if the extension is not found.

***

### addType()

> `static` **addType**(`extension`, `mimeType`): `void`

Defined in: [mime-type.ts:200](https://github.com/cmames/CoreRoute/blob/2321a2f3ce692b85f8184b538e97a27ab2bc12d1/src/mime-type.ts#L200)

Adds or updates a MIME type globally for a specific file extension.
Affects all static calls (MimeTypes.getType, MimeTypes.getTypeFromExtension)
as well as newly created instances.

#### Parameters

##### extension

`string`

The file extension (e.g., 'avif' or '.avif').

##### mimeType

`string`

The MIME type string (e.g., 'image/avif').

#### Returns

`void`

***

### getType()

> `static` **getType**(`file`): `string`

Defined in: [mime-type.ts:122](https://github.com/cmames/CoreRoute/blob/2321a2f3ce692b85f8184b538e97a27ab2bc12d1/src/mime-type.ts#L122)

Determines the MIME type of a file based on its extension.<br>
Uses a predefined list of common MIME types. If the extension is not recognized,<br>
it defaults to 'application/octet-stream'.<br>
<br>

#### Parameters

##### file

`string`

The path to the file.

#### Returns

`string`

The MIME type string for the file.
                 Defaults to 'application/octet-stream' if the extension is not found.

#### See

[https://developer.mozilla.org/fr/docs/Web/HTTP/Basics\_of\_HTTP/MIME\_types/Common\_types](https://developer.mozilla.org/fr/docs/Web/HTTP/Basics_of_HTTP/MIME_types/Common_types) for common MIME types.

***

### getTypeFromBuffer()

> `static` **getTypeFromBuffer**(`buffer`): `string` \| `null`

Defined in: [mime-type.ts:134](https://github.com/cmames/CoreRoute/blob/2321a2f3ce692b85f8184b538e97a27ab2bc12d1/src/mime-type.ts#L134)

Determines the MIME type of a buffer by inspecting its magic bytes.
Distinguishes RIFF-based formats (WEBP, WAV, AVI) using bytes 8..11.

#### Parameters

##### buffer

`Buffer`

The buffer containing the leading bytes (magic number).

#### Returns

`string` \| `null`

The detected MIME type string, or null if unrecognized.

***

### getTypeFromExtension()

> `static` **getTypeFromExtension**(`extension`): `string` \| `null`

Defined in: [mime-type.ts:166](https://github.com/cmames/CoreRoute/blob/2321a2f3ce692b85f8184b538e97a27ab2bc12d1/src/mime-type.ts#L166)

Determines the MIME type based on a file extension.

#### Parameters

##### extension

`string`

The file extension (without the leading dot).

#### Returns

`string` \| `null`

The MIME type string, or `null` if the extension is not found.
