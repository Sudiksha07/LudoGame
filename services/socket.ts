"use client";

import { io, type Socket } from "socket.io-client";

import type { SocketEvent } from "@/types/socket";

const SOCKET_URL = process.env.NEXT_PUBLIC_SOCKET_URL ?? "http://localhost:3001";

let socket: Socket | null = null;

export function getSocket(): Socket {
  if (!socket) {
    socket = io(SOCKET_URL, {
      autoConnect: false,
      transports: ["websocket", "polling"],
    });
  }

  return socket;
}

export function connectSocket(): Socket {
  const instance = getSocket();

  if (!instance.connected) {
    instance.connect();
  }

  return instance;
}

export function disconnectSocket(): void {
  if (socket?.connected) {
    socket.disconnect();
  }
}

export function onSocketEvent<T>(
  event: SocketEvent,
  handler: (payload: T) => void,
): () => void {
  const instance = getSocket();
  instance.on(event, handler);

  return () => {
    instance.off(event, handler);
  };
}
