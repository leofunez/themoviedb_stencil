# wc-top-detail



<!-- Auto Generated Below -->


## Properties

| Property      | Attribute      | Description | Type                   | Default     |
| ------------- | -------------- | ----------- | ---------------------- | ----------- |
| `average`     | `average`      |             | `number`               | `undefined` |
| `backdrop`    | `backdrop`     |             | `string`               | `undefined` |
| `categories`  | `categories`   |             | `string`               | `undefined` |
| `date`        | `date`         |             | `string`               | `undefined` |
| `headline`    | `headline`     |             | `string`               | `undefined` |
| `overview`    | `overview`     |             | `string`               | `undefined` |
| `postId`      | `post-id`      |             | `number`               | `undefined` |
| `tagline`     | `tagline`      |             | `string`               | `undefined` |
| `type`        | `type`         |             | `"movie" \| "tv-show"` | `undefined` |
| `videoSource` | `video-source` |             | `string`               | `undefined` |


## Dependencies

### Depends on

- [wc-five-stars](../wc-five-stars)
- [wc-like](../wc-like)
- [wc-play-trailer](../wc-play-trailer)
- [wc-video-overlay](../wc-video-overlay)

### Graph
```mermaid
graph TD;
  wc-top-detail --> wc-five-stars
  wc-top-detail --> wc-like
  wc-top-detail --> wc-play-trailer
  wc-top-detail --> wc-video-overlay
  wc-five-stars --> wc-star
  style wc-top-detail fill:#f9f,stroke:#333,stroke-width:4px
```

----------------------------------------------

*Built with [StencilJS](https://stenciljs.com/)*
