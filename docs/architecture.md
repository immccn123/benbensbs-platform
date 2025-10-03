---
sidebar_position: 2
---

# 犇站技术架构

## 最新架构图 (v6)

```mermaid
flowchart TD
    subgraph Frontend["前端层"]
        F["主站前端（Svelte）"]
        BH["Benben Hub (Svelte)"]
    end

    subgraph Backend["服务层"]
        B["后端<br>Rust + Rocket"]
        S["爬虫<br>Rust, reqwest + actix-web"]

        subgraph Data["数据层"]
            DB["数据库（PostgreSQL）"]
            subgraph Preprocess["预处理层"]
                CP["犇圈预处理器 (Rust)"]
            end
        end
    end

    subgraph Manual["人工干预层"]
        Human["人工统计"]
    end

    F -->|请求| B
    BH -->|请求| B
    B -->|读| DB
    S -->|写| DB
    DB ---|自主发现| S
    DB -->|逐个搜查（带增量）| CP
    CP -->|缓存| DB
    Human -->|读| DB
    F -.->|请求爬取| S
    S -.->|反馈爬取状态| F
```

## 历史架构图

### v0

```mermaid
flowchart LR
    subgraph 前端层
        F["前端<br>Vue/NaiveUI"]
    end
    
    subgraph 服务层
        subgraph Cache["缓存层"]
            C["lgfeed-railway-cache<br>FastAPI, 代理"]
            R["Redis 缓存"]
        end
        B["后端 (FastAPI)"]
        S["爬虫 (Python)"]
        subgraph Data["数据层"]
            DB["数据库 (PostgreSQL)"]
        end
    end

    F -->|请求| C
    C -->|命中| R
    C -->|未命中| B
    B -->|读| DB
    S -->|写| DB
```

### v1

```mermaid
flowchart LR
    subgraph 前端层
        F["前端<br> React (Remix) + SemanticUI"]
    end
    
    subgraph 服务层
        subgraph Cache["缓存层"]
            C["lgfeed-railway-cache<br>FastAPI, 代理"]
            R["Redis 缓存"]
        end
        B["后端 (FastAPI)"]
        S["爬虫 (Python)"]
        subgraph Data["数据层"]
            DB["数据库 (PostgreSQL)"]
        end
    end


    F -->|请求| C
    C -->|命中| R
    C -->|未命中| B
    B -->|读| DB
    S -->|写| DB
```

### v2

```mermaid
flowchart LR
    subgraph 前端层
        F["前端<br> React (Remix) + SemanticUI"]
    end

    subgraph 服务层
        B["后端 (FastAPI)"]
        S["爬虫 (Python)"]
        subgraph Data["数据层"]
            DB["数据库 (PostgreSQL)"]
        end
    end

    F -->|请求| B
    B -->|读| DB
    S -->|写| DB
```

### v3

```mermaid
flowchart LR
    subgraph 前端层
        F["前端<br> React (Remix) + SemanticUI"]
    end

    subgraph 服务层
        B["后端<br>Rust + Rocket"]
        S["爬虫 (Python)"]
        subgraph Data["数据层"]
            DB["数据库 (PostgreSQL)"]
        end
    end

    F -->|请求| B
    B -->|读| DB
    S -->|写| DB
```

### v4

```mermaid
flowchart LR
    subgraph 前端层
        F["前端（Svelte）"]
    end

    subgraph 服务层
        B["后端<br>Rust + Rocket"]
        S["爬虫 (Python)"]
        subgraph Data["数据层"]
            DB["数据库 (PostgreSQL)"]
        end
    end

    F -->|请求| B
    B -->|读| DB
    S -->|写| DB
```

### v5

```mermaid
flowchart LR
    subgraph 前端层
        F["前端（Svelte）"]
    end

    subgraph 服务层
        B["后端<br>Rust + Rocket"]
        S["爬虫<br>Rust, reqwest + actix-web"]

        subgraph Data["数据层"]
            DB["数据库（PostgreSQL）"]
        end
    end

    F -->|请求| B
    B -->|读| DB
    S -->|写| DB
    DB ---|自主发现| S
    F -.->|请求爬取| S
```
