"use client";

import { MenuSquareIcon } from "lucide-react";
import { Button } from "../ui/button";

export const Header = () => {
  return (
    <div className="fixed top-0 right-0">
      <div className="text-white p-2">
        {/* <Button onClick={() => console.log("hi")}>
          <MenuSquareIcon />
        </Button> */}
      </div>
    </div>
  );
};
