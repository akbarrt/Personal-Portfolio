import { Helmet } from "react-helmet-async";
import { profile } from "@/data/profile";

type PageMetaProps = {
  title: string;
  description: string;
  path?: string;
};

export function PageMeta({ title, description, path = "/" }: PageMetaProps) {
  const fullTitle = title === profile.name ? title : `${title} | ${profile.name}`;
  const url = `${profile.siteUrl}${path}`;

  return (
    <Helmet>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={url} />
      <meta property="og:type" content="website" />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={url} />
    </Helmet>
  );
}
