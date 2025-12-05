"use client";

import {
  Toaster as ChakraToaster,
  Portal,
  Spinner,
  Stack,
  Toast,
  createToaster,
} from "@chakra-ui/react";

export const toaster = createToaster({
  placement: "top-end",
  pauseOnPageIdle: true,
});

export const Toaster = () => {
  return (
    <Portal>
      <ChakraToaster toaster={toaster} insetInline={{ mdDown: "4" }}>
        {(toast) => (
          <Toast.Root
            width={{ md: "sm" }}
            maxH="70px"
            bg="#fff"
            // @ts-ignore
            borderLeft={`3px solid ${toast.color}`}
            color="#000"
          >
            {toast.type === "loading" ? (
              <Spinner size="sm" color="blue.solid" />
            ) : (
              // @ts-ignore
              <Toast.Indicator color={toast.color} />
            )}
            <Stack gap="1" flex="1" maxWidth="100%">
              {toast.description && (
                <Toast.Description>{toast.description}</Toast.Description>
              )}
            </Stack>
            {toast.action && (
              <Toast.ActionTrigger>{toast.action.label}</Toast.ActionTrigger>
            )}
            {/* @ts-ignore */}
            {toast.closable && <Toast.CloseTrigger color={toast.color} />}
          </Toast.Root>
        )}
      </ChakraToaster>
    </Portal>
  );
};
