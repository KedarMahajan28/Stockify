from langchain_chroma import Chroma
from langchain_huggingface import HuggingFaceEmbeddings
from langchain_core.documents import Document
from langchain_groq import ChatGroq
from langchain.chains import create_retrieval_chain
from langchain.chains.combine_documents import create_stuff_documents_chain
from langchain_core.prompts import ChatPromptTemplate
import os

persist_directory = "./chroma_db"
embeddings = HuggingFaceEmbeddings(model_name="all-MiniLM-L6-v2")

def get_vectorstore(ticker: str):
    """Get the vector store for a specific ticker."""
    collection_name = f"filings_{ticker.lower()}"
    return Chroma(
        collection_name=collection_name, 
        embedding_function=embeddings, 
        persist_directory=persist_directory
    )

def ingest_mock_filing(ticker: str):
    """Simulate downloading and ingesting an SEC 10-K filing into ChromaDB."""
    vectorstore = get_vectorstore(ticker)
    
    # We mock this for the demo. In a real app, you would download the SEC PDF, 
    # use PyPDFLoader, RecursiveCharacterTextSplitter, and then add_documents.
    mock_docs = [
        Document(page_content=f"The company {ticker} reported strong earnings this quarter driven by cloud growth.", metadata={"source": "10-Q"}),
        Document(page_content=f"A major risk factor for {ticker} is supply chain disruption in Southeast Asia.", metadata={"source": "10-K"}),
        Document(page_content=f"{ticker} CEO announced a new AI initiative aimed at reducing operational costs by 15%.", metadata={"source": "Earnings Call"})
    ]
    
    vecs = vectorstore.get()
    # If the collection is empty, populate it
    if len(vecs['ids']) == 0:
        vectorstore.add_documents(mock_docs)
    
    return vectorstore

def query_sec_filings(ticker: str, query: str) -> str:
    """RAG wrapper to search filings and generate an answer."""
    vectorstore = ingest_mock_filing(ticker) # Ensures data exists
    retriever = vectorstore.as_retriever(search_kwargs={"k": 2})
    
    llm = ChatGroq(model="llama-3.1-8b-instant", temperature=0.1)
    
    system_prompt = (
        "You are a financial analyst assistant. Use the following retrieved "
        "context drawn from SEC filings and earnings calls to answer the question. "
        "If you don't know the answer, say that you don't know."
        "\n\nContext:"
        "\n{context}"
    )
    
    prompt = ChatPromptTemplate.from_messages([
        ("system", system_prompt),
        ("human", "{input}"),
    ])
    
    question_answer_chain = create_stuff_documents_chain(llm, prompt)
    rag_chain = create_retrieval_chain(retriever, question_answer_chain)
    
    response = rag_chain.invoke({"input": query})
    return response["answer"]
