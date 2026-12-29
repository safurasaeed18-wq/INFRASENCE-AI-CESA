"""Initial platform schema with PostGIS support.

Revision ID: 001_initial_platform_schema
Revises:
Create Date: 2026-12-23
"""
from alembic import op
import sqlalchemy as sa
from geoalchemy2 import Geometry

revision = '001_initial_platform_schema'
down_revision = None
branch_labels = None
depends_on = None


def upgrade() -> None:
    op.execute('CREATE EXTENSION IF NOT EXISTS postgis')
    verification = sa.Enum('real', 'demo', 'disconnected', 'stale', 'unavailable', name='verificationstatus')
    asset_type = sa.Enum('bridge', 'road', 'tunnel', 'building', name='assettype')
    asset_type.create(op.get_bind(), checkfirst=True)
    verification.create(op.get_bind(), checkfirst=True)
    op.create_table('assets', sa.Column('id', sa.Uuid(), primary_key=True), sa.Column('name', sa.String(255), nullable=False), sa.Column('asset_type', asset_type, nullable=False), sa.Column('geometry', Geometry('GEOMETRY', srid=4326)), sa.Column('verification_status', verification, nullable=False), sa.Column('source', sa.String(255)), sa.Column('verified_at', sa.DateTime(timezone=True)), sa.Column('created_at', sa.DateTime(timezone=True), nullable=False))
    op.create_table('devices', sa.Column('id', sa.Uuid(), primary_key=True), sa.Column('asset_id', sa.Uuid(), sa.ForeignKey('assets.id'), nullable=False), sa.Column('external_identifier', sa.String(255), nullable=False, unique=True), sa.Column('connection_status', verification, nullable=False), sa.Column('last_seen_at', sa.DateTime(timezone=True)))
    op.create_table('telemetry', sa.Column('id', sa.Uuid(), primary_key=True), sa.Column('asset_id', sa.Uuid(), sa.ForeignKey('assets.id'), nullable=False), sa.Column('device_id', sa.Uuid(), sa.ForeignKey('devices.id')), sa.Column('metric', sa.String(120), nullable=False), sa.Column('value', sa.Numeric(), nullable=False), sa.Column('unit', sa.String(48), nullable=False), sa.Column('source', sa.String(255), nullable=False), sa.Column('measured_at', sa.DateTime(timezone=True), nullable=False), sa.Column('received_at', sa.DateTime(timezone=True), nullable=False), sa.Column('verification_status', verification, nullable=False))
    op.create_table('inspections', sa.Column('id', sa.Uuid(), primary_key=True), sa.Column('asset_id', sa.Uuid(), sa.ForeignKey('assets.id'), nullable=False), sa.Column('inspector_identity', sa.String(255), nullable=False), sa.Column('inspected_at', sa.DateTime(timezone=True), nullable=False), sa.Column('status', sa.String(80), nullable=False), sa.Column('evidence_metadata', sa.JSON(), nullable=False))
    op.create_table('alerts', sa.Column('id', sa.Uuid(), primary_key=True), sa.Column('asset_id', sa.Uuid(), sa.ForeignKey('assets.id'), nullable=False), sa.Column('category', sa.String(120), nullable=False), sa.Column('severity', sa.String(32), nullable=False), sa.Column('message', sa.Text(), nullable=False), sa.Column('occurred_at', sa.DateTime(timezone=True), nullable=False), sa.Column('verification_status', verification, nullable=False))
    op.create_table('image_metadata', sa.Column('id', sa.Uuid(), primary_key=True), sa.Column('asset_id', sa.Uuid(), sa.ForeignKey('assets.id')), sa.Column('storage_key', sa.String(512), nullable=False, unique=True), sa.Column('content_type', sa.String(100), nullable=False), sa.Column('size_bytes', sa.Integer(), nullable=False), sa.Column('uploaded_at', sa.DateTime(timezone=True), nullable=False), sa.Column('analysis_status', verification, nullable=False))


def downgrade() -> None:
    for table in ('image_metadata', 'alerts', 'inspections', 'telemetry', 'devices', 'assets'):
        op.drop_table(table)
    op.execute('DROP TYPE IF EXISTS verificationstatus')
    op.execute('DROP TYPE IF EXISTS assettype')
