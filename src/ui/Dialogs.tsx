import React from "react";
import { FormatToolbar } from "../format/FormatToolbar";
import { CustomizeDialog } from "./Customize";
import { GalleryDialog } from "./Gallery";
import { TransferDialog } from "./Transfer";

export const Dialogs = () => (
  <>
    <GalleryDialog />
    <CustomizeDialog />
    <TransferDialog />
    <FormatToolbar />
  </>
);
