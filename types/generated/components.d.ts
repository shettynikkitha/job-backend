import type { Schema, Struct } from '@strapi/strapi';

export interface JobRoleResponsibilities extends Struct.ComponentSchema {
  collectionName: 'components_job_role_responsibilities';
  info: {
    displayName: 'Points';
  };
  attributes: {
    Text: Schema.Attribute.String;
  };
}

declare module '@strapi/strapi' {
  export module Public {
    export interface ComponentSchemas {
      'job-role.responsibilities': JobRoleResponsibilities;
    }
  }
}
