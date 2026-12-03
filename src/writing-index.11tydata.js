module.exports = {
  eleventyComputed: {
    noindex: (d) => d.collections.posts.length === 0,
  },
};
