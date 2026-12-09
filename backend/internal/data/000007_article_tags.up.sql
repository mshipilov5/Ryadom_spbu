CREATE TABLE article_submission_tags (
    submission_id UUID NOT NULL REFERENCES content_submissions(id) ON DELETE CASCADE,
    tag_id BIGINT NOT NULL REFERENCES material_tags(id),
    PRIMARY KEY (submission_id, tag_id)
);

INSERT INTO article_submission_tags (submission_id, tag_id)
SELECT submission.id, link.tag_id
FROM content_submissions submission
JOIN material_tag_links link ON link.material_id = submission.material_id
WHERE submission.kind = 'article';
