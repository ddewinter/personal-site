// Applies to every post in this folder: layout and web address (/blog/<file-name>/)
export default {
  layout: "post.njk",
  permalink: (data) => `/blog/${data.page.fileSlug}/`,
};
