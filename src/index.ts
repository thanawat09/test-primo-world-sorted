
async function orderByASC(collection: number[], numbers: number[]): Promise<number[]> {
  const result = [...numbers];

  collection.forEach(num => {
    const i = result.findIndex(m => m >= num); // หาค่าใน result ที่มีค่ามากกว่าหรือเท่ากับ num
    if (i === -1) {
      // num มีค่ามากสุดให้ต่อท้าย
      result.push(num);
    } else {
      result.splice(i, 0, num) // เพิ่ม num ลงในตำแหน่งที่มีค่ามากกว่าหรือเท่ากับ num
    }
  })

  return result;
}

export async function merge(collection_1: number[], collection_2: number[], collection_3: number[]): Promise<number[]> {

  let result: number[] = collection_1.reverse(); // ** collection_1 เรียกจากมากไปน้อย

  result = await orderByASC(collection_2, result);
  result = await orderByASC(collection_3, result);

  return result;
}

async function index() {
  const collection_1 = [7, 5, 4, 3, 2, 1];
  const collection_2 = [0, 4, 5, 6, 7, 10];
  const collection_3 = [7, 8, 9, 11, 12];

  console.log(`collection_1 : ` + collection_1)
  console.log(`collection_2 : ` + collection_2)
  console.log(`collection_3 : ` + collection_3)

  const result: number[] = await merge(collection_1, collection_2, collection_3)

  console.log(`result : ` + result)
}

index()
