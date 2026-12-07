import { Row } from "@/components/shared/blueprint";
import { NotFound } from "@/components/shared/not-found";

export const metadata = {
  title: "Page Not Found",
};

export default function NotFoundPage() {
  return (
    <Row>
      <NotFound />
    </Row>
  );
}
