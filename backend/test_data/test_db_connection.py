"""
Database Connection Test Script
Tests connectivity and functionality of the PolarDB MySQL database
"""

import asyncio
import sys
import os
from pathlib import Path
from urllib.parse import quote

# Add backend directory to path to import app modules
sys.path.insert(0, str(Path(__file__).parent.parent))

from dotenv import load_dotenv
import sqlalchemy as sa
from sqlalchemy.ext.asyncio import create_async_engine, async_sessionmaker
from sqlalchemy.pool import NullPool

# Load environment variables
load_dotenv(Path(__file__).parent.parent / '.env')

def build_database_url():
    """Build DATABASE_URL from individual components"""
    host = os.getenv('DATABASE_HOST')
    user = os.getenv('DATABASE_USER')
    password = os.getenv('DATABASE_PASSWORD')
    name = os.getenv('DATABASE_NAME')
    
    if not all([host, user, password, name]):
        raise ValueError("Missing database credentials in .env file")
    
    # Parse host and port
    if ':' in host:
        host_part, port = host.split(':')
    else:
        host_part = host
        port = '3306'
    
    # URL encode password to handle special characters
    encoded_password = quote(password, safe='')
    
    database_url = f"mysql+aiomysql://{user}:{encoded_password}@{host_part}:{port}/{name}"
    return database_url

async def test_connection():
    """Test basic database connection"""
    print("=" * 60)
    print("DATABASE CONNECTION TEST")
    print("=" * 60)
    
    try:
        # Build URL
        database_url = build_database_url()
        print(f"\n✓ Database URL constructed successfully")
        print(f"  Host: {os.getenv('DATABASE_HOST')}")
        print(f"  Database: {os.getenv('DATABASE_NAME')}")
        print(f"  User: {os.getenv('DATABASE_USER')}")
        
        # Create engine
        engine = create_async_engine(
            database_url,
            echo=False,
            pool_pre_ping=True,
            poolclass=NullPool  # Use NullPool for testing to avoid connection pooling
        )
        print(f"\n✓ Engine created successfully")
        
        # Test connection
        async with engine.connect() as conn:
            result = await conn.execute(sa.text("SELECT 1 as connection_test"))
            row = result.fetchone()
            print(f"✓ Connection successful: {row}")
        
        await engine.dispose()
        print(f"\n✓ Engine disposed successfully")
        
    except Exception as e:
        print(f"\n✗ Connection failed: {str(e)}")
        return False
    
    return True

async def test_database_query():
    """Test database query execution"""
    print("\n" + "=" * 60)
    print("DATABASE QUERY TEST")
    print("=" * 60)
    
    try:
        database_url = build_database_url()
        engine = create_async_engine(
            database_url,
            echo=False,
            pool_pre_ping=True,
            poolclass=NullPool
        )
        
        # Test basic query
        async with engine.connect() as conn:
            # Get database version
            result = await conn.execute(sa.text("SELECT VERSION()"))
            version = result.scalar()
            print(f"\n✓ Database version: {version}")
            
            # Get database info
            result = await conn.execute(sa.text("SELECT DATABASE()"))
            current_db = result.scalar()
            print(f"✓ Current database: {current_db}")
            
            # List tables
            result = await conn.execute(sa.text("SHOW TABLES"))
            tables = result.fetchall()
            print(f"✓ Number of tables: {len(tables)}")
            if tables:
                print("  Tables found:")
                for table in tables:
                    print(f"    - {table[0]}")
        
        await engine.dispose()
        
    except Exception as e:
        print(f"\n✗ Query test failed: {str(e)}")
        return False
    
    return True

async def test_async_session():
    """Test async session creation"""
    print("\n" + "=" * 60)
    print("ASYNC SESSION TEST")
    print("=" * 60)
    
    try:
        database_url = build_database_url()
        engine = create_async_engine(
            database_url,
            echo=False,
            pool_pre_ping=True,
            poolclass=NullPool
        )
        
        SessionLocal = async_sessionmaker(bind=engine, expire_on_commit=False)
        
        async with SessionLocal() as session:
            result = await session.execute(sa.text("SELECT 1 as session_test"))
            row = result.fetchone()
            print(f"\n✓ Async session created successfully: {row}")
        
        await engine.dispose()
        
    except Exception as e:
        print(f"\n✗ Async session test failed: {str(e)}")
        return False
    
    return True

async def test_user_table():
    """Test access to User table if it exists"""
    print("\n" + "=" * 60)
    print("USER TABLE TEST")
    print("=" * 60)
    
    try:
        database_url = build_database_url()
        engine = create_async_engine(
            database_url,
            echo=False,
            pool_pre_ping=True,
            poolclass=NullPool
        )
        
        async with engine.connect() as conn:
            # Check if user table exists
            result = await conn.execute(sa.text("""
                SELECT TABLE_NAME FROM INFORMATION_SCHEMA.TABLES 
                WHERE TABLE_SCHEMA = DATABASE() AND TABLE_NAME = 'user'
            """))
            table_exists = result.fetchone()
            
            if table_exists:
                print(f"\n✓ 'user' table found")
                
                # Get table structure
                result = await conn.execute(sa.text("DESC user"))
                columns = result.fetchall()
                print("  Columns:")
                for col in columns:
                    col_name, col_type, null, key, default, extra = col
                    print(f"    - {col_name}: {col_type}")
                
                # Count records
                result = await conn.execute(sa.text("SELECT COUNT(*) FROM user"))
                count = result.scalar()
                print(f"\n✓ User records: {count}")
            else:
                print(f"\n⚠ 'user' table not found")
        
        await engine.dispose()
        
    except Exception as e:
        print(f"\n⚠ User table test skipped: {str(e)}")
        return True  # Don't fail if table doesn't exist
    
    return True

async def main():
    """Run all tests"""
    results = []
    
    results.append(("Connection Test", await test_connection()))
    results.append(("Query Test", await test_database_query()))
    results.append(("Async Session Test", await test_async_session()))
    results.append(("User Table Test", await test_user_table()))
    
    # Summary
    print("\n" + "=" * 60)
    print("TEST SUMMARY")
    print("=" * 60)
    
    for test_name, passed in results:
        status = "✓ PASSED" if passed else "✗ FAILED"
        print(f"{test_name}: {status}")
    
    all_passed = all(result[1] for result in results)
    
    if all_passed:
        print("\n✓ All tests passed!")
        return 0
    else:
        print("\n✗ Some tests failed")
        return 1

if __name__ == "__main__":
    exit_code = asyncio.run(main())
    sys.exit(exit_code)
