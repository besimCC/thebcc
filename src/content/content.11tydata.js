export default {
  layout: "layouts/article.njk",
  eleventyComputed: {
    permalink: (data) => `/articles/${data.slug}/`
  }
};
