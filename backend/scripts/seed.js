#!/usr/bin/env node
/**
 * Seed the database with realistic demo data (a team, an inventory, live assignments
 * and pending return requests) so every screen of ToolTrack has something to show.
 *
 * Usage:  npm run seed
 *
 * Safe to re-run: it only removes and recreates its own records (users on the
 * @tooltrack.demo domain and tools whose names appear in the list below).
 * Any other users and tools in the database are left untouched.
 *
 * Reads MONGO_URI from backend/.env (via dotenv).
 */

import dotenv from 'dotenv';
import mongoose from 'mongoose';
import path from 'path';
import { fileURLToPath } from 'url';
import User from '../models/User.js';
import Tool from '../models/Tool.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.resolve(__dirname, '..', '.env'), quiet: true });

const DEMO_DOMAIN = '@tooltrack.demo';
const DEMO_PASSWORD = 'Demo@1234';

const DAY = 24 * 60 * 60 * 1000;
const HOUR = 60 * 60 * 1000;
const ago = (ms) => new Date(Date.now() - ms);

// key → user. `key` is only used below to wire up assignments.
const users = [
  { key: 'admin',  name: 'Sarah Mitchell',  email: `admin${DEMO_DOMAIN}`,          role: 'admin',  joined: 182 },
  { key: 'thabo',  name: 'Thabo Nkosi',     email: `worker${DEMO_DOMAIN}`,         role: 'worker', joined: 160 },
  { key: 'grace',  name: 'Grace Okafor',    email: `grace.okafor${DEMO_DOMAIN}`,   role: 'admin',  joined: 150 },
  { key: 'lerato', name: 'Lerato Dlamini',  email: `lerato.dlamini${DEMO_DOMAIN}`, role: 'worker', joined: 141 },
  { key: 'pieter', name: 'Pieter van Wyk',  email: `pieter.vanwyk${DEMO_DOMAIN}`,  role: 'worker', joined: 118 },
  { key: 'aisha',  name: 'Aisha Patel',     email: `aisha.patel${DEMO_DOMAIN}`,    role: 'worker', joined: 97 },
  { key: 'sipho',  name: 'Sipho Mahlangu',  email: `sipho.mahlangu${DEMO_DOMAIN}`, role: 'worker', joined: 64 },
  { key: 'johan',  name: 'Johan Botha',     email: `johan.botha${DEMO_DOMAIN}`,    role: 'worker', joined: 21 },
];

// assignedTo: user key. pendingReturn: hours since the worker asked to return it.
const tools = [
  // Power tools
  { name: 'DeWalt 20V Cordless Drill Driver', category: 'Power Tools', qty: 4, location: 'Main Warehouse · Bay A3', condition: 'good',
    description: 'Brushless 2-speed drill with two 5Ah batteries and fast charger.', assignedTo: 'thabo' },
  { name: 'Makita 18V Impact Driver', category: 'Power Tools', qty: 3, location: 'Main Warehouse · Bay A3', condition: 'new',
    description: '3-speed impact driver, 180 Nm torque. Includes hard case.', assignedTo: 'pieter' },
  { name: 'Bosch GWS 750 Angle Grinder', category: 'Power Tools', qty: 2, location: 'Workshop · Cage 2', condition: 'good',
    description: '115 mm grinder with side handle and guard. Discs stocked separately.', assignedTo: 'lerato', pendingReturn: 3 },
  { name: 'Makita 185mm Circular Saw', category: 'Power Tools', qty: 2, location: 'Workshop · Cage 2', condition: 'fair',
    description: '1200 W circular saw with rip fence. Blade replaced last service.' },
  { name: 'Hilti TE 30 Rotary Hammer', category: 'Power Tools', qty: 1, location: 'Workshop · Cage 1', condition: 'good',
    description: 'SDS-plus combi hammer for concrete and masonry up to 28 mm.', assignedTo: 'sipho' },
  { name: 'Ryobi 18V Jigsaw', category: 'Power Tools', qty: 2, location: 'Main Warehouse · Bay A4', condition: 'good',
    description: 'Variable speed orbital jigsaw with tool-free blade change.' },
  { name: 'Festool ETS 125 Orbital Sander', category: 'Power Tools', qty: 2, location: 'Main Warehouse · Bay A4', condition: 'new',
    description: 'Random orbital sander with dust extraction port.' },
  { name: 'Bosch GBH 2-26 SDS Drill', category: 'Power Tools', qty: 1, location: 'Workshop · Repair Bench', condition: 'damaged',
    description: 'Chuck seized. Sent for quote with Bosch service centre.', damaged: true },

  // Hand tools
  { name: 'Stanley 25-Piece Socket Set', category: 'Hand Tools', qty: 6, location: 'Tool Crib · Drawer 4', condition: 'good',
    description: '1/2" drive metric sockets 10–32 mm with ratchet and extension.', assignedTo: 'thabo', pendingReturn: 26 },
  { name: 'Knipex Pliers Wrench 250mm', category: 'Hand Tools', qty: 5, location: 'Tool Crib · Drawer 2', condition: 'new',
    description: 'Adjustable parallel-jaw pliers wrench, chrome vanadium.' },
  { name: 'Estwing 16oz Claw Hammer', category: 'Hand Tools', qty: 8, location: 'Tool Crib · Rack 1', condition: 'good',
    description: 'Forged one-piece steel hammer with shock-reduction grip.', assignedTo: 'johan' },
  { name: 'Wera Kraftform Screwdriver Set', category: 'Hand Tools', qty: 6, location: 'Tool Crib · Drawer 1', condition: 'good',
    description: '12-piece slotted, Phillips and Pozidriv set with rack.' },
  { name: 'Bahco Hacksaw 300mm', category: 'Hand Tools', qty: 4, location: 'Tool Crib · Rack 2', condition: 'fair',
    description: 'Tension-adjustable frame. Spare bi-metal blades in crib.' },
  { name: 'Gedore Torque Wrench 20–200 Nm', category: 'Hand Tools', qty: 2, location: 'Tool Crib · Calibrated Cabinet', condition: 'good',
    description: 'Click-type torque wrench, calibrated quarterly.', assignedTo: 'aisha' },

  // Measuring tools
  { name: 'Bosch GLM 50 Laser Measure', category: 'Measuring Tools', qty: 3, location: 'Site Office · Shelf B', condition: 'new',
    description: '50 m laser distance meter with area and volume modes.', assignedTo: 'grace' },
  { name: 'Stabila 1200mm Spirit Level', category: 'Measuring Tools', qty: 4, location: 'Main Warehouse · Bay C1', condition: 'good',
    description: 'Aluminium box level with shock-absorbing end caps.' },
  { name: 'Fluke 117 Digital Multimeter', category: 'Measuring Tools', qty: 2, location: 'Electrical Store · Cabinet 1', condition: 'good',
    description: 'True-RMS multimeter with non-contact voltage detection.', assignedTo: 'thabo' },
  { name: 'Mitutoyo Digital Vernier Caliper', category: 'Measuring Tools', qty: 3, location: 'Tool Crib · Calibrated Cabinet', condition: 'good',
    description: '0–150 mm digital caliper, 0.01 mm resolution.' },
  { name: 'Leica Rotating Laser Level', category: 'Measuring Tools', qty: 1, location: 'Site Office · Shelf A', condition: 'good',
    description: 'Self-levelling rotating laser with receiver and tripod.', assignedTo: 'pieter', pendingReturn: 50 },

  // Safety equipment
  { name: '3M Full-Face Respirator', category: 'Safety Equipment', qty: 6, location: 'PPE Store · Cabinet 3', condition: 'new',
    description: '6000-series respirator. Filters issued per job.' },
  { name: 'Fall Arrest Harness Kit', category: 'Safety Equipment', qty: 4, location: 'PPE Store · Rack 1', condition: 'good',
    description: 'Full-body harness with 2 m shock-absorbing lanyard. Inspected monthly.', assignedTo: 'sipho' },
  { name: 'Arc-Rated Welding Helmet', category: 'Safety Equipment', qty: 3, location: 'Workshop · Welding Bay', condition: 'fair',
    description: 'Auto-darkening helmet, shade 9–13.' },
  { name: 'First Aid Kit — Regulation 7', category: 'Safety Equipment', qty: 5, location: 'Site Office · Wall Mount', condition: 'good',
    description: 'Restocked monthly. Contents list inside lid.' },

  // Other
  { name: 'Honda EU22i Generator', category: 'Other', qty: 1, location: 'Yard · Container 2', condition: 'good',
    description: '2.2 kVA inverter generator for site power during load-shedding.', assignedTo: 'lerato' },
  { name: 'Aluminium Extension Ladder 7.2m', category: 'Other', qty: 2, location: 'Yard · Ladder Rack', condition: 'poor',
    description: 'Feet worn, scheduled for replacement next quarter.' },
  { name: 'Kärcher K5 Pressure Washer', category: 'Other', qty: 1, location: 'Yard · Container 1', condition: 'good',
    description: '145 bar pressure washer with surface cleaner attachment.' },
];

async function main() {
  const mongoUri = process.env.MONGO_URI;
  if (!mongoUri) {
    console.error('MONGO_URI not found in backend/.env. Please set it before running this script.');
    process.exit(1);
  }

  await mongoose.connect(mongoUri);
  console.log(`Connected to MongoDB (${mongoose.connection.host}/${mongoose.connection.name})`);

  // Remove only records this script created previously
  const demoEmail = new RegExp(`${DEMO_DOMAIN.replace('.', '\\.')}$`);
  const removedUsers = await User.deleteMany({ email: demoEmail });
  const removedTools = await Tool.deleteMany({ name: { $in: tools.map((t) => t.name) } });
  console.log(`Cleared previous demo data: ${removedUsers.deletedCount} users, ${removedTools.deletedCount} tools`);

  const userIds = {};
  for (const u of users) {
    const joined = ago(u.joined * DAY);
    // save() runs the pre-save hook, which hashes the password
    const doc = await new User({
      name: u.name,
      email: u.email,
      password: DEMO_PASSWORD,
      role: u.role,
      createdAt: joined,
      updatedAt: joined,
    }).save({ timestamps: false });
    userIds[u.key] = doc._id;
  }

  for (const [i, t] of tools.entries()) {
    const assignee = t.assignedTo ? userIds[t.assignedTo] : null;
    const added = ago((170 - i * 5) * DAY);
    let status = 'available';
    if (t.damaged) status = 'damaged';
    else if (t.pendingReturn) status = 'pending-return';
    else if (assignee) status = 'in-use';

    await new Tool({
      name: t.name,
      description: t.description,
      category: t.category,
      totalQuantity: t.qty,
      availableQuantity: t.damaged ? t.qty - 1 : t.qty - (assignee ? 1 : 0),
      location: t.location,
      condition: t.condition,
      status,
      assignedTo: assignee,
      returnRequestedAt: t.pendingReturn ? ago(t.pendingReturn * HOUR) : null,
      returnRequestedBy: t.pendingReturn ? assignee : null,
      createdAt: added,
      updatedAt: t.pendingReturn ? ago(t.pendingReturn * HOUR) : added,
    }).save({ timestamps: false });
  }

  const counts = tools.reduce((acc, t) => {
    if (t.damaged) acc.damaged++;
    else if (t.pendingReturn) acc.pending++;
    else if (t.assignedTo) acc.inUse++;
    else acc.available++;
    return acc;
  }, { available: 0, inUse: 0, pending: 0, damaged: 0 });

  console.log(`Seeded ${users.length} users and ${tools.length} tools ` +
    `(${counts.available} available, ${counts.inUse} in use, ${counts.pending} pending return, ${counts.damaged} damaged)`);
  console.log('\nDemo logins (password for all: ' + DEMO_PASSWORD + ')');
  console.log(`  Admin:  admin${DEMO_DOMAIN}`);
  console.log(`  Worker: worker${DEMO_DOMAIN}`);
}

main()
  .then(() => mongoose.disconnect())
  .catch(async (err) => {
    console.error('Seeding failed:', err.message || err);
    await mongoose.disconnect();
    process.exit(1);
  });
