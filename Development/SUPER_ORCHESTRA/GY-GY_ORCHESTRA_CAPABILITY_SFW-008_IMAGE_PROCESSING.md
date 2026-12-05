# GY-GY ORCHESTRA — CAPABILITY SPECIFICATION

**ID:** `SFW-008`  
**Name:** `IMAGE_PROCESSING`  
**Qualification:** `COMPOSITE`  
**Domain:** `SOFTWARE / IMAGE_PROCESSING`  
**Version:** `1.0.0`  
**Date:** `2026-12-05`  
**Status:** ARCHITECTURALLY APPROVED

---

## 1. Purpose

`SFW-008 IMAGE_PROCESSING` is a composite software capability that technically processes already-existing digital images and image frames by applying defined geometric, visual, layer, channel and restoration operations.

Its responsibility is the technical modification of image data. It does not itself generate a new image from an intellectual prompt, interpret image semantics, recognize objects or perform intelligent semantic editing.

## 2. Functional scope

The capability groups the following functional directions.

### 2.1 Geometric processing

- resize and scale images;
- crop and trim image regions;
- rotate and mirror images;
- change canvas dimensions and aspect ratio;
- position, align and transform image elements using supplied parameters.

### 2.2 Visual adjustment

- adjust brightness, contrast, saturation, hue and color balance;
- apply technical filters and effects;
- sharpen or blur;
- perform color correction and other parameter-driven visual adjustments.

### 2.3 Layers and composition

- create, modify, reorder, show and hide layers;
- set layer opacity and transparency;
- apply masks and blending modes;
- combine multiple existing images or layers;
- merge or flatten layers;
- compose image elements according to supplied positions and parameters.

### 2.4 Image channels

- process alpha/transparency channels;
- process color channels and other technical image channels;
- configure channel values and channel combinations;
- preserve or modify channel information according to the requested operation.

### 2.5 Technical restoration

- reduce technical noise;
- sharpen and improve technical clarity;
- correct technical image defects;
- recover contrast or tonal information where supported by the method;
- perform interpolation-based upscaling;
- repair damaged areas by applying predetermined technical algorithms and supplied parameters.

Technical restoration in this capability does not include generative reconstruction or semantic inference of missing content.

### 2.6 Background operations

- remove or replace a background using supplied masks, coordinates, color thresholds or other technical parameters;
- preserve foreground regions identified by supplied technical selection data.

The capability does not independently understand which depicted object is the subject or semantically distinguish foreground from background.

### 2.7 Region selection

- select image regions using coordinates, geometric boundaries, masks and other explicit technical parameters;
- apply processing to a selected region or exclude a selected region.

Semantic object detection and recognition are outside this capability.

### 2.8 Frames and animation

- process an individual static image;
- process individual video frames supplied to it;
- process a sequence of frames using defined operations;
- process GIF and similar frame-based animations, including repeated operations over their frames.

This does not make the capability a video-editing capability: it processes supplied frames or frame sequences, not a video timeline or continuous video stream.

### 2.9 Batch processing

- apply the same or parameterized operations to multiple images;
- process collections of image files or image objects;
- produce individual processed outputs and corresponding technical status information.

Batch processing is an execution mode within the capability, not a separate capability qualification.

## 3. Inputs

Depending on the operation, inputs may include:

- one or more existing digital images;
- image frames or frame sequences;
- layer and channel information;
- masks, coordinates and selected regions;
- geometric and visual parameters;
- restoration parameters and technical processing rules;
- batch instructions and output requirements.

## 4. Outputs

Outputs may include:

- one or more processed images;
- processed frames or frame sequences;
- a processed GIF or similar frame-based animation;
- resulting layer/channel composition where supported;
- technical metadata describing applied operations;
- processing status, warnings and errors.

Creating a file from an output, converting its format or storing it persistently remains the responsibility of the corresponding file capabilities.

## 5. Qualification rationale — COMPOSITE

`IMAGE_PROCESSING` is classified as `COMPOSITE` because it unites several distinct but closely related technical image-processing functions: geometric processing, visual adjustment, layer composition, image restoration and channel processing.

These functions may be combined or used independently according to the task. The composite capability provides a coherent technical image-processing domain; it does not require every functional group to run in every execution.

## 6. Functional groups

The following names describe internal functional groups of this composite capability. They are not, by this specification alone, separately approved CAPABILITY registry records:

- `GEOMETRIC_PROCESSING`
- `VISUAL_ADJUSTMENT`
- `LAYER_COMPOSITION`
- `IMAGE_RESTORATION`
- `IMAGE_CHANNEL_PROCESSING`

## 7. Boundaries with neighboring capabilities

### 7.1 File and data capabilities

- `SFW-001 FILE_CREATION` creates a file containing an image-processing result; image processing itself produces the processed image object/result.
- `SFW-002 FILE_CONVERSION` converts file formats or representations. It is distinct from modifying image content or pixels.
- `SFW-003 FILE_VALIDATION` checks technical correctness of a file, not visual quality or semantic correctness of an image.
- `SFW-004 FILE_STORAGE` manages file-object storage lifecycle.
- `SFW-005 DATA_TRANSFORMATION` handles general data structure/representation transformations; `SFW-008` modifies image-specific visual and technical data.
- `SFW-006 DATA_VALIDATION` validates data against constraints; it does not perform image processing.
- `SFW-007 COMPUTATION` may supply calculations or numerical algorithms used internally by image processing, but does not own the image-processing result.

### 7.2 Intelligent image capabilities

- `INT-009 IMAGE_ANALYSIS` is responsible for semantic analysis and interpretation of image content.
- `INT-010 IMAGE_RECOGNITION` is responsible for recognizing objects or other semantic elements in images.
- Intelligent image capabilities may determine an object or region and provide a mask, coordinates or selection data to `SFW-008`. `SFW-008` then performs the technical modification using that supplied information.
- Generative image creation, semantic editing, semantic object removal and generative restoration/reconstruction are not included in `SFW-008`.

### 7.3 Video processing

Video editing and processing of a video stream, timeline, clips, transitions and other video-level structures are outside `SFW-008`. This capability can process individual supplied frames or a frame sequence, including GIF-like animations.

A workflow that extracts frames from video, processes them and reassembles a video may require distinct capabilities for video-level extraction/reassembly and image-frame processing. No unverified capability ID is assigned here.

### 7.4 Document and content capabilities

`SFW-009 DOCUMENT_GENERATION` places supplied images and illustrations into a document and structures the document. It does not replace technical image processing. Intelligent content-generation capabilities may create new imagery; that is distinct from processing an existing image.

## 8. Relationship with GY-GY ORCHESTRA

ORCHESTRA identifies the required capability, selects an eligible executor/resource and manages the ORCHESTRA task and attempt lifecycle under the applicable transition contract.

`SFW-008 IMAGE_PROCESSING` performs the assigned image-processing operations and returns processed image results and technical outcome information. It does not own the capability registry, resource registry, provider selection, global queues, task decomposition, execution planning or ORCHESTRA `TASK/ATTEMPT` lifecycle.

A processing engine is an execution mechanism, not the capability itself. A `CAPABILITY_BINDING` associates an eligible mechanism with a capability, while a `BINDING_INSTANCE` represents a concrete binding instance.

## 9. Exclusions and limitations

The capability does not, by itself:

- generate a new image from a text prompt or other intellectual instruction;
- interpret image meaning or perform semantic image analysis;
- recognize people, objects, scenes or other semantic elements;
- decide what object should be removed or changed based on meaning;
- perform generative inpainting, reconstruction or semantic restoration;
- generate artistic composition or illustration from a prompt;
- edit video timelines, clips, transitions or continuous video streams;
- create, convert or persist output files as a file-management responsibility;
- manage document composition or publication.

## 10. Internal consistency review

The capability consistently covers technical processing of existing image data. Semantic interpretation and recognition remain with intelligent image capabilities; file creation, conversion, validation and storage remain with file capabilities; document composition remains with `SFW-009`; video-level editing remains outside this scope.

The five functional groups are internal groupings, not a declaration of five additional CAPABILITY records. The distinction between processing supplied frames and editing a video stream is preserved.

This specification records the approved boundaries among the neighboring capabilities identified above. It does not claim a fresh exhaustive audit of every active entry in the 111-record common capability catalogue.

## 11. Approval and change control

This specification records the architecturally approved definition of `SFW-008 IMAGE_PROCESSING`. Changes to its purpose, qualification, domain or responsibility boundaries require a separately reviewed architectural change. Publication of this document does not authorize implementation changes in application code or Supabase.
