/**
 * @param {{ env: (key: string, defaultValue?: any) => string }} param0
 */

module.exports = ({ env }) => ({
  upload: {
    config: {
      provider: 'strapi-provider-upload-imagekit',
      providerOptions: {
        publicKey: env('IMAGEKIT_PUBLIC_KEY'),
        privateKey: env('IMAGEKIT_PRIVATE_KEY'),
        urlEndpoint: env('IMAGEKIT_URL_ENDPOINT'),
        params: {
          folder: env('IMAGEKIT_FOLDER', 'strapi-uploads'), // default folder
        },
      },
    },
  },
});
