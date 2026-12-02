import { CollectionPage } from "@/features/collections/CollectionPage";
import { getCollectionMetadata } from "@/features/collections/collections";

const slug = "fravelz";

export const metadata = getCollectionMetadata(slug);

export default function Page() {
  return <CollectionPage slug={slug} />;
}
