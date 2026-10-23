import type { ReactDoctorConfig } from "react-doctor/api";

export default {
  ignore: {
    rules: [
      // Admin SDK lists orders after session auth; Firestore rules enforce uid on client reads.
      "react-doctor/firebase-query-filter-as-auth",
      // next/og ImageResponse requires a native <img> in the OG JSX tree.
      "react-doctor/nextjs-no-img-element",
    ],
  },
} satisfies ReactDoctorConfig;
