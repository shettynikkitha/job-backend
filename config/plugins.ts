import type { Core } from '@strapi/strapi';

const config = ({ env }: Core.Config.Shared.ConfigParams): Core.Config.Plugin => ({
//     preview: {
//   enabled: true,
//     // …
// } 
  graphql: {
    config: {
      // v4CompatibilityMode: true,
      apolloServer: {
        formatError: (error) => {
          return {
            message: error.message || 'An error occurred',
          };
        },
      },
    },
  },
  // "location-plugin": {
	// 	enabled:  true,
	// },

upload: {
    config: {
      provider: "cloudinary",
      providerOptions: {
        cloud_name: env("CLOUDINARY_NAME"),
        api_key: env("CLOUDINARY_KEY"),
        api_secret: env("CLOUDINARY_SECRET"),
      },
      actionOptions: {
        upload: {},
        delete: {},
      },
    },
  },
});

export default config;
