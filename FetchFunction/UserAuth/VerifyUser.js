import fetchReq from "@/FetchFunction/FetchFunction/NetWorkRequest";
export async function authenticateUsesr(parentUrl, url, data) {
  let response = await fetchReq(parentUrl, url, data);
  return response;
}
