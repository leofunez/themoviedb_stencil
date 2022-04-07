# wc-post-card



<!-- Auto Generated Below -->


## Properties

| Property     | Attribute     | Description | Type                                            | Default     |
| ------------ | ------------- | ----------- | ----------------------------------------------- | ----------- |
| `dataString` | `data-string` |             | `string`                                        | `""`        |
| `isFeatured` | `is-featured` |             | `boolean`                                       | `false`     |
| `postId`     | `post-id`     |             | `number`                                        | `undefined` |
| `postType`   | `post-type`   |             | `"movie" \| "person" \| "tv-show"`              | `undefined` |
| `size`       | `size`        |             | `"large" \| "medium" \| "mini-card" \| "small"` | `"medium"`  |


## Events

| Event                 | Description | Type               |
| --------------------- | ----------- | ------------------ |
| `togglePostCardClick` |             | `CustomEvent<any>` |


## Dependencies

### Used by

 - [wc-posts-grid](../wc-posts-grid)

### Depends on

- [wc-like](../wc-like)
- [wc-average](../wc-average)
- [wc-five-stars](../wc-five-stars)

### Graph
```mermaid
graph TD;
  wc-post-card --> wc-like
  wc-post-card --> wc-average
  wc-post-card --> wc-five-stars
  wc-five-stars --> wc-star
  wc-posts-grid --> wc-post-card
  style wc-post-card fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
