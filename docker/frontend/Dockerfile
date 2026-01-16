# ベースイメージ
FROM node:20-alpine

# 作業ディレクトリを設定
WORKDIR /app

# パッケージファイルだけ先にコピーしてキャッシュを効かせる
COPY frontend/package*.json ./

# 依存パッケージをインストール
RUN npm install

# アプリの全コードをコピー
COPY frontend ./

# Next.jsのビルド（開発中なら不要）
# RUN npm run build

# ポートを開ける
EXPOSE 3000

# アプリ起動
CMD ["npm", "run", "dev"]
