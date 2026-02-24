import { NextRequest, NextResponse } from "next/server";
import grpcClient from "@/lib/grpc-client";
import grpc from "@grpc/grpc-js";

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get("id") || "User";

    // ครอบด้วย Promise เพื่อให้ใช้ async/await ได้สวยๆ
    const result = await new Promise((resolve, reject) => {
      grpcClient.FindUser(
        { id, is_return_address: true, is_return_company: true },
        (err: { code: number; message: string } | null, response: any) => {
          try {
            if (err) {
              const errorResponse = new Error(err.message);
              (errorResponse as any).code = (err as any).code;
              reject(errorResponse);
            } else resolve(response);
          } catch (error) {
            console.error("Error processing gRPC response:", error);
            reject(error);
          }
        },
      );
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("API[GET - USER]|[ERROR]| => ", error);
    let statusCode = 500; // ค่าเริ่มต้นเป็น Internal Server Error
    if ((error as any).code === grpc.status.INVALID_ARGUMENT) statusCode = 400;
    if ((error as any).code === grpc.status.UNAUTHENTICATED) statusCode = 401;
    if ((error as any).code === grpc.status.NOT_FOUND) statusCode = 404;
    return NextResponse.json(
      { error: (error as Error).message },
      { status: statusCode },
    );
  }
}
