package se.bonniernews.news.data

interface NewsApi {
    suspend fun fetchNews(page: Int, pageSize: Int): NewsPage
}
