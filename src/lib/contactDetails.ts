import * as yup from 'yup';

export const contactDetails = {
  phone: yup.string().transform(value => typeof value === 'string' ? value.replace(/[()]/g, '') : value).trim().max(30)
    .matches(/^\+?[0-9][0-9 -]{6,}$/, { message: 'Enter a valid phone number.', excludeEmptyString: true })
    .default('')
    .when('email', {
      is: (email: string | undefined) => !email,
      then: (field) => field.required('Enter an email address or a phone number.'),
    }),
  email: yup.string().trim().max(254).email('Enter a valid email address.').default(''),
};
