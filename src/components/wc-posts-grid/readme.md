# wc-posts-grid



<!-- Auto Generated Below -->


## Properties

| Property       | Attribute       | Description | Type                               | Default   |
| -------------- | --------------- | ----------- | ---------------------------------- | --------- |
| `postsString`  | `posts-string`  |             | `string`                           | `"[]"`    |
| `refreshPosts` | `refresh-posts` |             | `boolean`                          | `false`   |
| `size`         | `size`          |             | `"featured" \| "large" \| "small"` | `"large"` |
| `type`         | `type`          |             | `string`                           | `"movie"` |


## Events

| Event                 | Description | Type                  |
| --------------------- | ----------- | --------------------- |
| `postsInLocalStorage` |             | `CustomEvent<object>` |


## Dependencies

### Depends on

- [wc-post-card](../wc-post-card)

### Graph
```mermaid
graph TD;
  wc-posts-grid --> wc-post-card
  wc-post-card --> wc-like
  wc-post-card --> wc-average
  wc-post-card --> wc-five-stars
  wc-five-stars --> wc-star
  style wc-posts-grid fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
