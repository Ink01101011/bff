import * as grpc from '@grpc/grpc-js';
import * as protoLoader from '@grpc/proto-loader';
import path from 'path';

const PROTO_PATH = path.join(process.cwd(), 'proto/greet.proto');

const packageDefinition = protoLoader.loadSync(PROTO_PATH, {
  keepCase: true,
  longs: String,
  enums: String,
  defaults: true,
  oneofs: true,
});

const greetProto = grpc.loadPackageDefinition(packageDefinition).Greeter;

// ฟังก์ชันสำหรับสร้าง Client ใหม่
const createClient = () => {
  console.log('--- กำลังสร้าง gRPC Client ตัวใหม่ ---');
  return new greetProto(
    'localhost:50051',
    grpc.credentials.createInsecure()
  );
};

// ใช้เทคนิค Singleton โดยเก็บไว้ใน global ของ Node.js
const globalForGrpc = global;
const grpcClient = globalForGrpc.grpcClient ?? createClient();

// ถ้าไม่ใช่ Production ให้เก็บไว้ใน global เพื่อใช้ซ้ำตอน Hot Reload
if (process.env.NODE_ENV !== 'production') {
  globalForGrpc.grpcClient = grpcClient;
}

export default grpcClient;