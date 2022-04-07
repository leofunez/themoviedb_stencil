# wc-like



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description | Type      | Default          |
| -------------- | --------------- | ----------- | --------- | ---------------- |
| `fillColor`    | `fill-color`    |             | `string`  | `COLORS.RED`     |
| `isAbsolute`   | `is-absolute`   |             | `boolean` | `undefined`      |
| `isActive`     | `is-active`     |             | `boolean` | `false`          |
| `paddingStyle` | `padding-style` |             | `string`  | `undefined`      |
| `size`         | `size`          |             | `number`  | `28`             |
| `strokeColor`  | `stroke-color`  |             | `string`  | `COLORS.DARKEST` |
| `strokeWidth`  | `stroke-width`  |             | `number`  | `2`              |


## Events

| Event             | Description | Type                   |
| ----------------- | ----------- | ---------------------- |
| `toggleLikeClick` |             | `CustomEvent<boolean>` |


## Dependencies

### Used by

 - [wc-post-card](../wc-post-card)
 - [wc-top-detail](../wc-top-detail)

### Graph
```mermaid
graph TD;
  wc-post-card --> wc-like
  wc-top-detail --> wc-like
  style wc-like fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
