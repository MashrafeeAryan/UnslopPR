// The same output contract drives both extension interfaces.
export const schema = {
 type: "object", additionalProperties: false,
 properties: {
  what: {type:"string"}, breakdown: {type:"array",items:{type:"object",additionalProperties:false,properties:{part:{type:"string"},meaning:{type:"string"}},required:["part","meaning"]}},
  why:{type:"string"}, question:{type:"string"}, answer:{type:"string"}
 }, required:["what","breakdown","why","question","answer"]
};
