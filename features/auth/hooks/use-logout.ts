"use client"

import { useMutation, useQueryClient } from "@tanstack/react-query"
import { useAuthStore } from "../store/auth-store"
import { logout } from "../api/auth-api"

export function useLogout() {
  const queryClient = useQueryClient()
  const clearAuth = useAuthStore((state) => state.clearAuth)

  return useMutation({
    mutationFn: logout,

    onSuccess: () => {
      clearAuth()
      queryClient.removeQueries({ queryKey: ["auth"] })
    },
  })
}
