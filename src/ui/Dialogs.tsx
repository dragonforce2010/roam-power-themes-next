import React from "react";
import { FormatToolbar } from "../format/FormatToolbar";
import { CleanupDialog } from "./Cleanup";
import { CustomizeDialog } from "./Customize";
import { GalleryDialog } from "./Gallery";
import { TransferDialog } from "./Transfer";

export const Dialogs = () => (
  <>
    <GalleryDialog />
    <CustomizeDialog />
    <TransferDialog />
    <CleanupDialog />
    <FormatToolbar />
  </>
);
