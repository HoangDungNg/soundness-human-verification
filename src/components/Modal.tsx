import React from "react"
import {
  Dialog,
  DialogPanel,
  DialogTitle,
  DialogBackdrop,
} from "@headlessui/react"
import { AnimatePresence, motion, type Variants } from "framer-motion"

interface ModalProps {
  isOpen: boolean
  onClose: () => void
  children: React.ReactNode
  title?: string
}

const modalContentVariants: Variants = {
  hidden: {
    y: "-100vh",
    opacity: 0,
    scale: 0.8,
  },
  visible: {
    y: 0,
    opacity: 1,
    scale: 1,
    transition: {
      type: "spring",
      damping: 25,
      stiffness: 500,
    },
  },
  exit: {
    y: "-100vh",
    opacity: 0,
    scale: 0.8,
    transition: { duration: 0.2 },
  },
}

export const Modal: React.FC<ModalProps> = ({
  isOpen,
  onClose,
  children,
  title,
}) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <Dialog
          static
          open={isOpen}
          onClose={onClose}
          className="relative z-10"
        >
          <DialogBackdrop
            as={motion.div}
            className="fixed inset-0 bg-black/75"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          />

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <DialogPanel
                as={motion.div}
                className="relative w-full max-w-md overflow-hidden rounded-2xl bg-black p-6 text-left align-middle shadow-xl border border-[#00ffe7]"
                variants={modalContentVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
              >
                {title && (
                  <DialogTitle className="text-lg font-medium leading-6 text-gray-100 border-b border-gray-700 pb-3 mb-4">
                    {title}
                  </DialogTitle>
                )}

                <div className="mt-4 text-gray-300">{children}</div>

                <div className="absolute top-4 right-4">
                  <button
                    type="button"
                    className="inline-flex justify-center rounded-md border border-transparent bg-[#182cd2] px-2 py-1 text-sm font-medium text-gray-200 hover:bg-[#1121a3] focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
                    onClick={onClose}
                  >
                    <span className="sr-only">Close modal</span>
                    <svg
                      className="h-5 w-5"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth="2"
                        d="M6 18L18 6M6 6l12 12"
                      />
                    </svg>
                  </button>
                </div>
              </DialogPanel>
            </div>
          </div>
        </Dialog>
      )}
    </AnimatePresence>
  )
}
