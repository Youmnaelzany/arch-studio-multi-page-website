import { ArrowBigRight } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <main className="">
      <div className="">
        <Button variant={"primary"} size={"primary"}>
          Button <ArrowBigRight />
        </Button>
        <Button variant={"number"} size={"icon"}>
          01
        </Button>
      </div>
    </main>
  );
}
