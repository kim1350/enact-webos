export type ElasticHit<T> = {
  _id: string;
  _index: string;
  _score: number;
  _source: T;
};
